(function () {
  const data = window.JUHUE;
  const peopleById = Object.fromEntries(data.people.map((p) => [p.id, p]));
  const archivesById = Object.fromEntries(data.archives.map((doc) => [doc.id, doc]));

  const proofLabel = {
    acte: "Acte d'archive",
    imprime: "Source officielle",
    index: "Relevé d'archive",
    h: "À confirmer",
    famille: "Confirmé en famille"
  };

  const sheetBranch = {
    juhue: "Branche Juhué",
    leduc: "Branche Le Duc",
    morvan: "Branche Morvan",
    dourver: "Branche Dourver"
  };

  const proofExplain = {
    acte: "Fait lu sur une pièce d'archive. Le scan de cette pièce n'est pas dans la galerie du site ; la référence exacte suit.",
    imprime: "Ouvrage, notice officielle, presse ou site de référence. L'acte sous-jacent n'a pas toujours été rouvert ici.",
    index: "Fichier, arbre ou index qui cite parfois un acte, sans que l'image ait été ouverte dans ce dossier.",
    h: "Rapprochement probable, conflit de dates, ou lien encore à prouver sur pièce.",
    famille: "Identité indiquée par Mathieu, sans acte consulté dans ce dossier."
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mention(proof, source, archiveId) {
    const key = proofLabel[proof] ? proof : "index";
    const archiveAttr = archiveId && archivesById[archiveId] ? ` data-archive="${escapeHtml(archiveId)}"` : "";
    const sourceText = source || proofExplain[key];
    return `<button type="button" class="source-mention" data-proof="${key}"${archiveAttr} data-source="${escapeHtml(sourceText)}">${proofLabel[key]}</button>`;
  }

  function yearOf(value) {
    const match = String(value || "").match(/\b(1[6-9]\d{2}|20\d{2})\b/);
    return match ? match[1] : "";
  }

  function lifespan(person) {
    const birth = yearOf(person.birth);
    const death = yearOf(person.death);
    if (birth && death) return `${birth} – ${death}`;
    if (birth) return birth;
    if (death) return death;
    if (person.birth || person.death) return [person.birth, person.death].filter(Boolean).join(" — ");
    return "Dates non données";
  }

  function archiveForFact(person, label, proof) {
    if (proof !== "acte" || !person.archive || !archivesById[person.archive]) return "";
    const key = label.toLowerCase();
    if (person.archive === "brest-1918") return key.includes("matricule") ? person.archive : "";
    if (key.includes("naissance") || key.includes("âge") || key.includes("nom et âge") || key.includes("parents") || key.includes("métier en 1853")) {
      return person.archive;
    }
    return "";
  }

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#nav-links");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const treeBoard = document.querySelector("#tree-board");
  const detail = document.querySelector("#person-detail");
  const backdrop = document.querySelector("#sheet-backdrop");
  const sourcePop = document.querySelector("#source-pop");
  const search = document.querySelector("#tree-search");
  let treeBranch = "all";
  let openPersonId = "";

  function personMatches(person, query) {
    if (!query) return true;
    const hay = [person.name, person.birth, person.death, person.places, person.occupation, person.notes]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  }

  function renderTree() {
    const query = search.value.trim().toLowerCase();
    const lineages = data.lineages.filter((line) => treeBranch === "all" || line.id === treeBranch);
    treeBoard.innerHTML = lineages.map((line) => {
      const generations = line.generations.map((gen) => {
        const cards = gen.ids
          .map((id) => peopleById[id])
          .filter((person) => person && personMatches(person, query))
          .map((person) => {
            const expanded = person.id === openPersonId;
            return `<button class="ancestor" type="button" data-person="${person.id}" aria-expanded="${expanded}">
              <strong>${escapeHtml(person.name)}</strong>
              <small>${escapeHtml(lifespan(person))}</small>
              ${person.occupation ? `<span class="metier">${escapeHtml(person.occupation)}</span>` : ""}
            </button>`;
          }).join("");
        if (!cards) return "";
        return `<li class="pedigree-gen"><p class="pedigree-label">${escapeHtml(gen.label)}</p><div class="pedigree-people">${cards}</div></li>`;
      }).join("");
      if (!generations.trim()) {
        return `<article class="pedigree" data-branch="${line.id}"><header class="pedigree-head"><h3>${escapeHtml(line.title)}</h3><p>Aucun résultat pour cette recherche.</p></header></article>`;
      }
      return `<article class="pedigree" data-branch="${line.id}">
        <header class="pedigree-head">
          <h3>${escapeHtml(line.title)}</h3>
          <p>${escapeHtml(line.intro)}</p>
        </header>
        <ol class="pedigree-line">${generations}</ol>
      </article>`;
    }).join("");
  }

  function closeSheet() {
    openPersonId = "";
    detail.hidden = true;
    backdrop.hidden = true;
    detail.innerHTML = "";
    document.body.style.overflow = "";
    treeBoard.querySelectorAll(".ancestor").forEach((btn) => btn.setAttribute("aria-expanded", "false"));
  }

  function showPerson(id) {
    const person = peopleById[id];
    if (!person) return;
    closePop();
    openPersonId = id;
    const rows = person.facts.map(([label, value, proof]) => {
      const archiveId = archiveForFact(person, label, proof);
      const source = archiveId
        ? archivesById[archiveId].meta
        : `${person.name} — ${label}. ${person.sources}`;
      return `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)} ${mention(proof, source, archiveId)}</dd>`;
    }).join("");
    detail.hidden = false;
    backdrop.hidden = false;
    detail.innerHTML = `
      <div class="sheet-top">
        <p class="sheet-kicker">${escapeHtml(sheetBranch[person.branch] || "")}</p>
        <button class="sheet-close" type="button" id="sheet-close">Fermer</button>
      </div>
      <h3 id="sheet-title">${escapeHtml(person.name)}</h3>
      <p class="sheet-meta">${person.occupation ? `<span>${escapeHtml(person.occupation)}</span>` : ""}${mention(person.proof, person.sources, person.proof === "acte" ? person.archive : "")}</p>
      <dl>
        ${person.birth ? `<dt>Naissance</dt><dd>${escapeHtml(person.birth)}</dd>` : ""}
        ${person.death ? `<dt>Décès</dt><dd>${escapeHtml(person.death)}</dd>` : ""}
        ${person.places ? `<dt>Lieux</dt><dd>${escapeHtml(person.places)}</dd>` : ""}
        ${rows}
        <dt>Sources</dt><dd>${escapeHtml(person.sources)}</dd>
        ${person.notes ? `<dt>Notes</dt><dd>${escapeHtml(person.notes)}</dd>` : ""}
      </dl>`;
    detail.setAttribute("role", "dialog");
    detail.setAttribute("aria-modal", "true");
    detail.setAttribute("aria-labelledby", "sheet-title");
    if (window.matchMedia("(max-width: 900px)").matches) document.body.style.overflow = "hidden";
    treeBoard.querySelectorAll(".ancestor").forEach((btn) => {
      btn.setAttribute("aria-expanded", String(btn.dataset.person === id));
    });
    document.querySelector("#sheet-close").focus();
  }

  document.querySelectorAll("[data-tree-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      treeBranch = btn.dataset.treeBranch;
      document.querySelectorAll("[data-tree-branch]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderTree();
    });
  });
  search.addEventListener("input", renderTree);
  treeBoard.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-person]");
    if (btn) showPerson(btn.dataset.person);
  });
  backdrop.addEventListener("click", closeSheet);
  detail.addEventListener("click", (event) => {
    if (event.target.closest("#sheet-close")) closeSheet();
  });
  renderTree();

  const archivesList = document.querySelector("#archives-list");
  archivesList.innerHTML = data.archives.map((doc) => `
    <article class="archive">
      <figure>
        <img src="${doc.image}" alt="${escapeHtml(doc.alt)}" data-lightbox="${doc.image}" data-archive="${doc.id}" data-caption="${escapeHtml(doc.title)}">
        <figcaption>${escapeHtml(doc.meta)} ${mention(doc.proof, doc.meta, doc.id)}</figcaption>
      </figure>
      <div class="body">
        <h3>${escapeHtml(doc.title)}</h3>
        <p>${escapeHtml(doc.meta)}</p>
        <div class="transcript">${escapeHtml(doc.transcript)}</div>
      </div>
    </article>
  `).join("");

  const map = L.map("map", { scrollWheelZoom: false }).setView([47.2, -1.2], 6);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18
  }).addTo(map);

  const colors = { juhue: "#8a4b2f", leduc: "#2f5d50", morvan: "#3d5278", dourver: "#1f4e6b" };
  let mapBranch = "all";
  let markers = [];

  function markerColor(place) {
    if (mapBranch !== "all" && place.branches.includes(mapBranch)) return colors[mapBranch];
    return colors[place.branches[0]] || "#1b3344";
  }

  function renderMarkers() {
    markers.forEach((marker) => map.removeLayer(marker));
    markers = [];
    data.places
      .filter((place) => mapBranch === "all" || place.branches.includes(mapBranch))
      .forEach((place) => {
        const marker = L.circleMarker([place.lat, place.lng], {
          radius: 7,
          color: "#fffaf3",
          weight: 1.5,
          fillColor: markerColor(place),
          fillOpacity: 0.92
        }).addTo(map);
        const items = place.events.map((event) => `<li>${escapeHtml(event)}</li>`).join("");
        const branchNames = place.branches.map((b) => data.branches[b]).join(" · ");
        marker.bindPopup(`<h4>${escapeHtml(place.name)}</h4><p>${escapeHtml(branchNames)}</p><ul>${items}</ul>`);
        markers.push(marker);
      });
  }

  const views = {
    normandie: { center: [48.9, -1.0], zoom: 8 },
    bretagne: { center: [48.25, -4.15], zoom: 8 }
  };

  function setView(name) {
    if (name === "france") {
      const points = data.places
        .filter((place) => mapBranch === "all" || place.branches.includes(mapBranch))
        .map((place) => [place.lat, place.lng]);
      if (points.length) map.fitBounds(points, { padding: [28, 28], maxZoom: 6 });
    } else {
      const view = views[name];
      map.setView(view.center, view.zoom);
    }
    document.querySelectorAll("[data-zoom]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.zoom === name));
    });
  }

  document.querySelectorAll("[data-map-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mapBranch = btn.dataset.mapBranch;
      document.querySelectorAll("[data-map-branch]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderMarkers();
      const activeZoom = document.querySelector("[data-zoom][aria-pressed='true']");
      if (activeZoom) setView(activeZoom.dataset.zoom);
    });
  });
  document.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.zoom));
  });
  renderMarkers();
  setView("france");
  window.addEventListener("load", () => map.invalidateSize());

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const lightboxBody = document.querySelector("#lightbox-body");
  const lightboxTranscript = document.querySelector("#lightbox-transcript");
  const stage = document.querySelector("#lightbox-stage");
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function applyTransform() {
    lightboxImage.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(${scale})`;
  }

  function openLightbox(src, caption, alt, transcript) {
    closePop();
    lightbox.hidden = false;
    lightbox.classList.add("open");
    lightboxImage.src = src;
    lightboxImage.alt = alt || caption || "";
    lightboxCaption.textContent = caption || "";
    lightboxTranscript.textContent = transcript || "";
    lightboxBody.classList.toggle("no-transcript", !transcript);
    scale = 1;
    tx = 0;
    ty = 0;
    const fitImage = () => {
      const fit = Math.min(
        (stage.clientWidth * 0.92) / lightboxImage.naturalWidth,
        (stage.clientHeight * 0.92) / lightboxImage.naturalHeight,
        1
      );
      scale = fit || 1;
      applyTransform();
    };
    if (lightboxImage.complete && lightboxImage.naturalWidth) fitImage();
    else lightboxImage.onload = fitImage;
    document.body.style.overflow = "hidden";
    document.querySelector("#lightbox-close").focus();
  }

  function openArchive(id) {
    const doc = archivesById[id];
    if (!doc) return false;
    openLightbox(doc.image, doc.title, doc.alt, doc.transcript);
    return true;
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxTranscript.textContent = "";
    document.body.style.overflow = detail.hidden ? "" : (window.matchMedia("(max-width: 900px)").matches ? "hidden" : "");
  }

  function closePop() {
    sourcePop.hidden = true;
    sourcePop.innerHTML = "";
  }

  function placePop(btn) {
    const rect = btn.getBoundingClientRect();
    sourcePop.hidden = false;
    const width = sourcePop.offsetWidth;
    const height = sourcePop.offsetHeight;
    let left = Math.min(rect.left, window.innerWidth - width - 12);
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 12) top = Math.max(12, rect.top - height - 8);
    sourcePop.style.left = `${Math.max(12, left)}px`;
    sourcePop.style.top = `${top}px`;
  }

  function showSource(btn) {
    const archiveId = btn.dataset.archive;
    if (archiveId && openArchive(archiveId)) return;
    const key = proofLabel[btn.dataset.proof] ? btn.dataset.proof : "index";
    sourcePop.innerHTML = `
      <button class="source-pop-close" type="button" id="source-pop-close">Fermer</button>
      <strong>${proofLabel[key]}</strong>
      <p>${escapeHtml(proofExplain[key])}</p>
      <p>${escapeHtml(btn.dataset.source || "Référence non précisée dans cette mention.")}</p>`;
    placePop(btn);
    document.querySelector("#source-pop-close").focus();
  }

  document.body.addEventListener("click", (event) => {
    const mentionBtn = event.target.closest(".source-mention");
    if (mentionBtn) {
      event.preventDefault();
      event.stopPropagation();
      showSource(mentionBtn);
      return;
    }
    if (!sourcePop.hidden && !event.target.closest("#source-pop")) closePop();
    const img = event.target.closest("[data-lightbox]");
    if (!img) return;
    const archiveId = img.dataset.archive;
    if (archiveId && archivesById[archiveId]) {
      openArchive(archiveId);
      return;
    }
    openLightbox(img.dataset.lightbox, img.dataset.caption, img.alt, "");
  });

  sourcePop.addEventListener("click", (event) => {
    if (event.target.closest("#source-pop-close")) closePop();
  });

  document.querySelector("#lightbox-close").addEventListener("click", closeLightbox);
  document.querySelector("#zoom-in").addEventListener("click", () => {
    scale = Math.min(scale + 0.25, 6);
    applyTransform();
  });
  document.querySelector("#zoom-out").addEventListener("click", () => {
    scale = Math.max(scale - 0.25, 0.4);
    applyTransform();
  });
  document.querySelector("#zoom-reset").addEventListener("click", () => {
    scale = 1;
    tx = 0;
    ty = 0;
    applyTransform();
  });
  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    scale = Math.min(6, Math.max(0.4, scale + (event.deltaY < 0 ? 0.15 : -0.15)));
    applyTransform();
  }, { passive: false });
  stage.addEventListener("pointerdown", (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    tx += event.clientX - lastX;
    ty += event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    applyTransform();
  });
  stage.addEventListener("pointerup", () => { dragging = false; });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (lightbox.classList.contains("open")) closeLightbox();
    else if (!sourcePop.hidden) closePop();
    else if (!detail.hidden) closeSheet();
  });
  window.addEventListener("resize", () => {
    if (!sourcePop.hidden) closePop();
  });
})();
