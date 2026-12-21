(function () {
  const data = window.JUHUE;
  const peopleById = Object.fromEntries(data.people.map((p) => [p.id, p]));

  const proofLabel = {
    acte: "ACTE",
    imprime: "IMPRIMÉ",
    index: "INDEX",
    h: "H",
    famille: "FAMILLE"
  };

  function badge(proof) {
    const key = proofLabel[proof] ? proof : "index";
    return `<span class="badge ${key}">${proofLabel[key] || proof}</span>`;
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
  const search = document.querySelector("#tree-search");
  let treeBranch = "all";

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
            const dates = [person.birth, person.death].filter(Boolean).join(" — ");
            return `<button class="person" type="button" data-person="${person.id}" aria-expanded="false">
              <strong>${person.name}</strong>
              <small>${dates || "Dates non données"}</small>
              ${person.occupation ? `<span class="metier">${person.occupation}</span>` : ""}
              ${badge(person.proof)}
            </button>`;
          }).join("");
        if (!cards) return "";
        return `<div class="gen"><div class="gen-label">${gen.label}</div><div class="people">${cards}</div></div>`;
      }).join("");
      if (!generations.trim()) {
        return `<article class="lineage"><h3>${line.title}</h3><p>Aucun résultat pour cette recherche.</p></article>`;
      }
      return `<article class="lineage"><h3>${line.title}</h3><p>${line.intro}</p>${generations}</article>`;
    }).join("");
  }

  function showPerson(id) {
    const person = peopleById[id];
    if (!person) return;
    const rows = person.facts.map(([label, value, proof]) =>
      `<dt>${label}</dt><dd>${value} ${badge(proof)}</dd>`
    ).join("");
    detail.hidden = false;
    detail.innerHTML = `
      <h3>${person.name}</h3>
      <p>${badge(person.proof)} ${person.occupation ? "· " + person.occupation : ""}</p>
      <dl>
        ${person.birth ? `<dt>Naissance</dt><dd>${person.birth}</dd>` : ""}
        ${person.death ? `<dt>Décès</dt><dd>${person.death}</dd>` : ""}
        ${person.places ? `<dt>Lieux</dt><dd>${person.places}</dd>` : ""}
        ${rows}
        <dt>Sources</dt><dd>${person.sources}</dd>
        ${person.notes ? `<dt>Notes</dt><dd>${person.notes}</dd>` : ""}
      </dl>`;
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    treeBoard.querySelectorAll(".person").forEach((btn) => {
      btn.setAttribute("aria-expanded", String(btn.dataset.person === id));
    });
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
  renderTree();

  const archivesList = document.querySelector("#archives-list");
  archivesList.innerHTML = data.archives.map((doc) => `
    <article class="archive">
      <figure>
        <img src="${doc.image}" alt="${doc.alt}" data-lightbox="${doc.image}" data-caption="${doc.title}">
        <figcaption>${doc.meta} ${badge(doc.proof)}</figcaption>
      </figure>
      <div class="body">
        <h3>${doc.title}</h3>
        <p>${doc.meta}</p>
        <div class="transcript">${doc.transcript}</div>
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
        const items = place.events.map((event) => `<li>${event}</li>`).join("");
        const branchNames = place.branches.map((b) => data.branches[b]).join(" · ");
        marker.bindPopup(`<h4>${place.name}</h4><p>${branchNames}</p><ul>${items}</ul>`);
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

  function openLightbox(src, caption, alt) {
    lightbox.hidden = false;
    lightbox.classList.add("open");
    lightboxImage.src = src;
    lightboxImage.alt = alt || caption || "";
    lightboxCaption.textContent = caption || "";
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

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  document.body.addEventListener("click", (event) => {
    const img = event.target.closest("[data-lightbox]");
    if (!img) return;
    openLightbox(img.dataset.lightbox, img.dataset.caption, img.alt);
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
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
})();
