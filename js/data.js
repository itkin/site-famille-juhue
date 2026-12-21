/* Données du dossier Juhué. Aucun fait n'est ajouté hors rapports et images fournis. */
window.JUHUE = {
  branches: {
    juhue: "Juhué / Leroux",
    leduc: "Le Duc / Lachasse",
    morvan: "Morvan",
    dourver: "Dourver / Naux / Malgorn / Prat / Allançon"
  },

  people: [
    { id: "mathieu", name: "Mathieu Juhué", branch: "juhue", branches: ["juhue", "leduc", "morvan", "dourver"],
      birth: "16 avril 1983, Caen", death: "", places: "Caen",
      occupation: "", proof: "famille",
      facts: [
        ["Naissance", "16 avril 1983 à Caen", "famille"],
        ["Parents", "Daniel Juhué et Aude Morvan", "famille"]
      ],
      sources: "Dossier familial transmis pour Mathieu Juhué.",
      notes: "Point de départ de l'ascendance présentée ici." },

    { id: "daniel", name: "Daniel Juhué", branch: "juhue", branches: ["juhue", "leduc"],
      birth: "11 mai 1938, Coulouvray-Boisbenâtre", death: "", places: "Coulouvray-Boisbenâtre",
      occupation: "", proof: "famille",
      facts: [
        ["Naissance", "11 mai 1938 à Coulouvray-Boisbenâtre", "famille"],
        ["Parents", "Louis Albert Marie Juhué et Renée Marie Le Duc", "index"],
        ["Sœur", "Michèle, née Juhué, épouse Mesnigé — identité familiale ; le rattachement précis est donné par l'arbre nanybol1", "famille"]
      ],
      sources: "Confirmation familiale ; arbre nanybol1 pour la fratrie.",
      notes: "Absent du fichier des décès INSEE, ce qui est normal s'il est vivant." },

    { id: "aude", name: "Aude Marie Dominique Morvan", branch: "morvan", branches: ["morvan", "dourver"],
      birth: "4 mai 1954, Casablanca", death: "9 avril 2013, Suresnes", places: "Casablanca, Suresnes, Ploemeur",
      occupation: "Inspectrice générale de la jeunesse et des sports", proof: "imprime",
      facts: [
        ["Naissance", "4 mai 1954 à Casablanca", "index"],
        ["Décès", "9 avril 2013 à Suresnes, acte n° 249 ; obsèques à Ploemeur", "imprime"],
        ["Métier", "Inspectrice générale de la jeunesse et des sports, nommée le 6 février 2013 ; auparavant directrice régionale de la jeunesse et des sports de Franche-Comté (2006-2009)", "imprime"],
        ["Distinction", "Chevalier de l'Ordre national du Mérite, Journal officiel du 15 mai 2010, pour 35 ans d'activités professionnelles", "imprime"],
        ["Parents", "Julien Morvan et Anne Marcelle Marie Dourver, selon le cadre familial ; la filiation complète reste à lire sur l'acte de naissance", "famille"]
      ],
      sources: "Fichier INSEE ; avis Ouest-France du 11 avril 2013 ; Journal officiel.",
      notes: "L'acte de naissance de Casablanca est détenu par le Service central d'état civil à Nantes." },

    { id: "louis-albert", name: "Louis Albert Marie Juhué", branch: "juhue", branches: ["juhue"],
      birth: "22 mai 1900, Mortain", death: "10 février 1981, Granville", places: "Mortain, Cuves, Coulouvray-Boisbenâtre, Granville",
      occupation: "Instituteur, directeur d'école, résistant", proof: "imprime",
      facts: [
        ["Naissance", "22 mai 1900 à Mortain", "index"],
        ["Décès", "10 février 1981 à Granville, acte n° 36", "index"],
        ["Métier", "Instituteur à Cuves le 28 juillet 1934, puis directeur de l'école de garçons de Coulouvray-Boisbenâtre en octobre 1934", "index"],
        ["Résistance", "En mars-avril 1943, il héberge des réfractaires au STO, distribue des cartes d'alimentation et diffuse des tracts. Après l'arrestation de Robert Colléate, il contacte Léon Pinel ; Arsène Paris le rattache au réseau. De juin à août 1944, il diffuse les nouvelles de la radio et aide des prisonniers russes évadés.", "imprime"],
        ["Témoignage", "En octobre 1944, Louis Pétri, « Commandant Tanguy », écrit : « Patriote fervent, a apporté une aide entièrement désintéressée à la Résistance. » Aucune décoration n'a été trouvée.", "imprime"],
        ["Parents", "Louis Marie Juhué et Sidonie Joséphine Marie Leroux", "index"],
        ["Épouse", "Renée Marie Le Duc ; date et lieu du mariage non trouvés", "index"]
      ],
      sources: "INSEE ; Wikimanche ; arbre nanybol1 citant L'Ouest-Éclair des 25 et 28 juillet 1934, articles non ouverts.",
      notes: "La cote « 1 T 1/318 » des Archives de la Manche n'a pas été confirmée. Aucune entrée JUHUÉ dans l'index SHD GR 16 P." },

    { id: "renee", name: "Renée Marie Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "28 décembre 1910, Carentan", death: "25 novembre 2005, Granville", places: "Carentan, Granville",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "28 décembre 1910 à Carentan", "index"],
        ["Décès", "25 novembre 2005 à Granville, acte n° 329", "index"],
        ["Nom", "État civil « Le Duc », et non « Leduc »", "index"],
        ["Parents", "René Le Duc et Marie Eugénie Joséphine Lachasse", "index"]
      ],
      sources: "INSEE ; arbre nanybol1.",
      notes: "Aucun métier n'est documenté pour elle dans les rapports." },

    { id: "julien", name: "Julien Morvan", branch: "morvan", branches: ["morvan"],
      birth: "17 septembre 1927, Lambézellec", death: "29 juin 2005, Brest", places: "Lambézellec, Brest",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "17 septembre 1927 à Lambézellec, aujourd'hui Brest", "index"],
        ["Décès", "29 juin 2005 à Brest, acte n° 978", "index"],
        ["Parents et métier", "Non trouvés", "h"]
      ],
      sources: "INSEE. Aucun arbre public trouvé.",
      notes: "Le patronyme Morvan est très répandu en Finistère : aucun rattachement sans acte. La naissance de 1927 n'est pas en ligne aux Archives de Brest, dont les naissances s'arrêtent en 1925." },

    { id: "anne", name: "Anne Marcelle Marie Dourver", branch: "dourver", branches: ["dourver", "morvan"],
      birth: "5 février 1928, Nancy", death: "16 mai 2022, Ploemeur", places: "Nancy, Ploemeur",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "5 février 1928 à Nancy", "index"],
        ["Décès", "16 mai 2022 à Ploemeur, acte n° 204", "index"],
        ["Père", "Marcel Victor Dourver, confirmé par Mathieu", "famille"],
        ["Mère", "Marie Josèphe Félicienne Le Coat : hypothèse forte, non prouvée par un acte", "h"],
        ["Frère", "Robert Dourver, vivant en 2013 selon l'avis de décès d'Aude", "imprime"]
      ],
      sources: "INSEE ; confirmation familiale pour le père ; avis Ouest-France 2013.",
      notes: "La naissance à Nancy n'est pas en ligne. La mention marginale de cet acte donnerait le mariage avec Julien Morvan." },

    { id: "louis-marie", name: "Louis Marie Juhué", branch: "juhue", branches: ["juhue"],
      birth: "19 janvier 1871, Barenton", death: "31 mars 1947, Mortain", places: "Barenton, Saint-Jean-du-Corail, Mortain, Bion",
      occupation: "Cultivateur, puis receveur de l'octroi, puis cafetier", proof: "index",
      facts: [
        ["Naissance", "19 janvier 1871 à Barenton", "index"],
        ["Décès", "31 mars 1947 à Mortain, selon l'arbre nanybol1 seul", "index"],
        ["Métiers", "Cultivateur à Saint-Jean-du-Corail en 1896 ; receveur de l'octroi en 1903 (une seule source) ; cafetier à Mortain en 1927", "index"],
        ["Mariage", "28 septembre 1896 à Bion, avec Sidonie Joséphine Marie Leroux", "index"]
      ],
      sources: "Arbres genea50com et nanybol1.",
      notes: "Un autre arbre le dit né à Mortain : cette mention est écartée par les rapports, car elle paraît déduite de la naissance de Marcel en 1903." },

    { id: "sidonie", name: "Sidonie Joséphine Marie Leroux", branch: "juhue", branches: ["juhue"],
      birth: "9 mai 1872, Husson", death: "9 février 1953, Mortain", places: "Husson, Mortain",
      occupation: "Couturière", proof: "index",
      facts: [
        ["Naissance", "9 mai 1872 à Husson, lieu-dit Jossonière", "index"],
        ["Décès", "9 février 1953 à Mortain", "index"],
        ["Métier", "Couturière", "index"],
        ["Parents", "Pierre François Marie Leroux et Marie Louise Françoise Lerichehomme", "index"]
      ],
      sources: "Arbre genea50com.",
      notes: "" },

    { id: "emile", name: "Émile Désiré Juhué", branch: "juhue", branches: ["juhue"],
      birth: "19 septembre 1829, Oisseau", death: "29 septembre 1871, Barenton", places: "Oisseau, Barenton",
      occupation: "Laboureur, cultivateur", proof: "acte",
      facts: [
        ["Naissance", "19 septembre 1829 à Oisseau (Mayenne), acte lu sur l'image du registre 4 E 201/29, vue 54", "acte"],
        ["Décès", "29 septembre 1871 à Barenton, hameau de la Marcherais, huit mois après la naissance de Louis Marie", "index"],
        ["Métier", "Laboureur, cultivateur", "index"],
        ["Parents", "Jean Mathurin Juhué, menuisier, et Françoise Le Roux, nommés dans l'acte de 1829", "acte"],
        ["Mariage", "7 juin 1859 à Barenton, avec Philomène Angélique Hamon", "index"]
      ],
      sources: "Acte de naissance d'Oisseau, 1829 ; arbres nanybol1 et genea50com pour le décès et le mariage.",
      notes: "Le patronyme est écrit « Juhué » dans l'acte.",
      archive: "emile-1829" },

    { id: "philomene", name: "Philomène Angélique Hamon", branch: "juhue", branches: ["juhue"],
      birth: "9 février 1839, Barenton", death: "", places: "Barenton",
      occupation: "Domestique", proof: "index",
      facts: [
        ["Naissance", "9 février 1839 à Barenton", "index"],
        ["Métier", "Domestique", "index"],
        ["Parents", "Charles François Hamon et Prudence Angélique Pouet", "index"]
      ],
      sources: "Arbres ; cote déclarée AD50 5 Mi 214, vue 682/1008, non vérifiée sur image.",
      notes: "" },

    { id: "jean-mathurin", name: "Jean Mathurin Juhué", branch: "juhue", branches: ["juhue"],
      birth: "7 septembre 1803, Saint-Cyr-du-Bailleul", death: "", places: "Saint-Cyr-du-Bailleul, Oisseau",
      occupation: "Menuisier", proof: "acte",
      facts: [
        ["Métier et domicile en 1829", "Menuisier, 25 ans, domicilié au bourg d'Oisseau", "acte"],
        ["Naissance selon les arbres", "7 septembre 1803, 20 fructidor an XI, à Saint-Cyr-du-Bailleul, hameau de Launay", "index"],
        ["Naissance lue sur l'acte de 1829", "« né en St Cir du Bail… », la fin du mot étant coupée par le bord de la capture", "acte"],
        ["Épouse", "Françoise, dite Henriette dans les arbres, Le Roux ou Leroux", "acte"],
        ["Mariage", "8 ou 18 septembre 1828 à Saint-Cyr-du-Bailleul : les arbres divergent", "index"]
      ],
      sources: "Acte de naissance de 1829 ; arbres nanybol1 et genea50com.",
      notes: "L'âge de 25 ans en septembre 1829 ne concorde pas parfaitement avec une naissance le 7 septembre 1803, qui donnerait 26 ans. En 1859, il est dit absent du pays depuis environ vingt ans ; son consentement passe par acte notarié." },

    { id: "francoise-leroux", name: "Françoise Henriette Leroux", branch: "juhue", branches: ["juhue"],
      birth: "1er juillet 1797, Barenton", death: "2 février 1868, Barenton", places: "Barenton, Oisseau",
      occupation: "Servante, puis cultivatrice", proof: "index",
      facts: [
        ["Nom dans l'acte de 1829", "Françoise Le Roux, épouse du déclarant", "acte"],
        ["Naissance", "1er juillet 1797, 13 messidor an V, à Barenton", "index"],
        ["Décès", "2 février 1868 à Barenton", "index"],
        ["Métier", "Servante, puis cultivatrice", "index"]
      ],
      sources: "Acte de 1829 pour le nom lu ; arbre nanybol1 pour les dates et le métier.",
      notes: "Le témoin Pierre Le Roux, laboureur, 45 ans, est dit oncle de l'enfant dans l'acte de 1829." },

    { id: "jean-anne", name: "Jean Anne Juhué", branch: "juhue", branches: ["juhue"],
      birth: "28 ou 29 octobre 1765, Savigny-le-Vieux", death: "8 juin 1826, Saint-Cyr-du-Bailleul", places: "Savigny-le-Vieux, Passais, Saint-Cyr-du-Bailleul",
      occupation: "Sabotier", proof: "index",
      facts: [
        ["Naissance", "28 octobre 1765 selon plusieurs arbres ; 29 octobre selon nanybol1. Lieu : Savigny-le-Vieux ; nanybol1 écrit « Savigny, 50210 », tenu pour une erreur de commune", "index"],
        ["Décès", "8 juin 1826 à Saint-Cyr-du-Bailleul, village de la Gouterie", "index"],
        ["Métier", "Sabotier", "index"],
        ["Mariages", "Premier mariage avec Marie Dubois ; second mariage le 19 janvier 1799, 30 nivôse an VII, à Passais, patronyme écrit « Juhés »", "index"]
      ],
      sources: "Arbres nanybol1, genea50com, jpm095, amongodin.",
      notes: "genea50com l'appelle aussi « Jean Aimé »." },

    { id: "jeanne-mottier", name: "Jeanne Mottier", branch: "juhue", branches: ["juhue"],
      birth: "1772", death: "", places: "",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "1772", "index"],
        ["Parents", "Mathurin Mottier, vers 1743, et Jeanne Ruault, vers 1735", "index"]
      ],
      sources: "Arbres cités au round 2.",
      notes: "Aucun métier n'est indiqué." },

    { id: "francois-juhe", name: "François Juhué", branch: "juhue", branches: ["juhue"],
      birth: "vers 1732, ou 1735, ou 27 septembre 1737 à Moulines", death: "13 ou 14 juin 1806, Torchamp", places: "Moulines, Torchamp, Savigny-le-Vieux",
      occupation: "Sabotier selon un arbre", proof: "index",
      facts: [
        ["Naissance", "Conflit : vers 1732, vers 1735, ou 27 septembre 1737 à Moulines", "index"],
        ["Décès", "13 juin 1806 à Torchamp, Orne, au Bourg ; un relevé donne aussi le 14 juin", "index"],
        ["Métier", "Sabotier, selon l'arbre gontrang cité en phase 4", "index"],
        ["Épouse", "Jeanne Guymond ou Guimond", "index"]
      ],
      sources: "nanybol1, jpm095, mbeaulaton2, gontrang, gerardpoussier.",
      notes: "L'identification du François mort à Torchamp avec le François né à Moulines en 1737 est une hypothèse forte, non un acte de mariage retrouvé." },

    { id: "jeanne-guymond", name: "Jeanne Guymond", branch: "juhue", branches: ["juhue"],
      birth: "vers 1731-1735", death: "1808 ou 1811", places: "",
      occupation: "", proof: "index",
      facts: [
        ["Décès", "1808 selon gpoupinet ; 1811 selon nanybol1", "index"],
        ["Parents", "Guillaume Guymond ou Guimont et Jeanne Ruault", "index"]
      ],
      sources: "Arbres cités aux rounds 2 à 4.",
      notes: "Graphies Guymond, Guimond, Guimont." },

    { id: "francois-rene", name: "François René Juhé", branch: "juhue", branches: ["juhue"],
      birth: "9 mars 1712, Moulines", death: "22 avril 1768, Moulines", places: "Moulines",
      occupation: "Journalier", proof: "h",
      facts: [
        ["Naissance et décès", "9 mars 1712 – 22 avril 1768, Moulines", "index"],
        ["Métier", "Journalier", "index"],
        ["Lien avec François", "Père proposé de François né en 1737 ; union « sans mariage » avec Catherine Lange", "h"]
      ],
      sources: "Arbres mbeaulaton2 et jay, via le round 3.",
      notes: "Ce rattachement dépend de l'identification, encore hypothétique, de François." },

    { id: "marin", name: "Marin Juhé", branch: "juhue", branches: ["juhue"],
      birth: "23 février 1673, Villechien", death: "3 mai 1743, Moulines", places: "Villechien, Moulines, Notre-Dame-du-Touchet",
      occupation: "", proof: "h",
      facts: [
        ["Naissance", "23 février 1673 à Villechien selon mbeaulaton2 ; un autre arbre écrit 1663", "index"],
        ["Décès", "3 mai 1743 à Moulines", "index"],
        ["Mariage", "13 septembre 1695 à Notre-Dame-du-Touchet, avec Jeanne Loisel", "index"]
      ],
      sources: "mbeaulaton2 ; cote déclarée AD50 5 Mi 2033, vue 61.",
      notes: "Placé dans la lignée seulement comme ascendance proposée, au même titre d'hypothèse que le lien François René → François." },

    { id: "olivier", name: "Olivier Juhé", branch: "juhue", branches: ["juhue"],
      birth: "vers 1638", death: "6 janvier 1700, Notre-Dame-du-Touchet", places: "Notre-Dame-du-Touchet",
      occupation: "", proof: "h",
      facts: [
        ["Décès", "6 janvier 1700 à Notre-Dame-du-Touchet", "index"],
        ["Épouse", "Anne Drouet, décédée le 20 décembre 1699 à Notre-Dame-du-Touchet", "index"]
      ],
      sources: "mbeaulaton2 ; cotes déclarées, non vérifiées.",
      notes: "Ascendance proposée jusqu'au XVIIe siècle, sous réserve de la chaîne encore hypothétique au-dessus de Jean Anne." },

    { id: "rene-leduc", name: "René Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "11 octobre 1881, Condé-sur-Vire", death: "4 septembre 1916, Chilly", places: "Condé-sur-Vire, Saint-Côme-du-Mont, Saint-Hilaire-Petitville, Carentan, Chilly, Maucourt",
      occupation: "Employé de commerce, adjudant-chef", proof: "index",
      facts: [
        ["Naissance", "11 octobre 1881 à Condé-sur-Vire, La Mautelière", "index"],
        ["Métier", "Employé de commerce à Saint-Côme-du-Mont en 1901 et au mariage de 1910", "index"],
        ["Mariage", "4 février 1910 à Saint-Hilaire-Petitville, avec Marie Eugénie Joséphine Lachasse", "index"],
        ["Guerre", "Arrivé au corps le 12 août 1914 ; adjudant-chef en avril 1916 ; 136e régiment d'infanterie", "index"],
        ["Mort", "Tué à l'ennemi le 4 septembre 1916 à Chilly (Somme), mort pour la France ; inhumé à la nécropole nationale de Maucourt, tombe n° 1340", "index"],
        ["Citation", "« Sous officier d'un calme et d'une bravoure qui ne se sont jamais démentis depuis le début de la campagne. Tombé glorieusement pour la France en assurant crânement sa mission d'adjoint au chef de bataillon au cours de l'attaque de Chilly. »", "index"],
        ["Historique", "« Leduc René, adjudant » figure parmi les tués du 136e RI pour les combats de Chilly, Maucourt et Chaulnes, dans l'historique régimentaire de 1920", "imprime"],
        ["Décorations", "Médaille militaire et Croix de guerre, selon les arbres", "index"]
      ],
      sources: "Arbres papiercrepon, nanybol1, fanettes ; Historique du 136e RI, Rennes, 1920.",
      notes: "La date du 4 septembre 1916 vient des arbres et concorde avec l'assaut du 136e ce jour-là. La fiche Mémoire des Hommes n'a pas été ouverte. Élevé par un oncle Bucaille, instituteur à Torigni-sur-Vire." },

    { id: "lachasse-marie", name: "Marie Eugénie Joséphine Lachasse", branch: "leduc", branches: ["leduc"],
      birth: "1er décembre 1887, Saint-Sauveur-Lendelin", death: "Giéville, date non précisée", places: "Saint-Sauveur-Lendelin, Carentan, Giéville",
      occupation: "Institutrice", proof: "index",
      facts: [
        ["Naissance", "1er décembre 1887 à Saint-Sauveur-Lendelin, village de l'Aumône", "index"],
        ["Décès", "À Giéville ; la date n'est pas donnée", "index"],
        ["Métier", "Institutrice à Carentan en 1910 et en 1914 ; certificat d'études pédagogiques en 1914", "index"],
        ["Parents", "Albert Clément Lachasse et Maria Joséphine Fauny", "index"]
      ],
      sources: "nanybol1 ; papiercrepon, qui cite Gallica.",
      notes: "" },

    { id: "georges-leduc", name: "Georges Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "28 mars 1852, Le Mesnil-Eury", death: "", places: "Le Mesnil-Eury, Torigny-sur-Vire",
      occupation: "Cultivateur", proof: "index",
      facts: [
        ["Naissance", "28 mars 1852 à Le Mesnil-Eury, La Poissonnerie", "index"],
        ["Métier", "Cultivateur à Torigny-sur-Vire en 1880", "index"],
        ["Épouse", "Félicité Constance Lebourgeois, mariage le 14 septembre 1880 aux Oubeaux", "index"]
      ],
      sources: "nanybol1.",
      notes: "Cousin germain du sculpteur Arthur Jacques Le Duc, selon le rattachement d'Arthur comme fils de Charles et petit-fils de Joachim." },

    { id: "felicite-lebourgeois", name: "Félicité Constance Lebourgeois", branch: "leduc", branches: ["leduc"],
      birth: "13 septembre 1860, Isigny-sur-Mer", death: "", places: "Isigny-sur-Mer, Les Oubeaux",
      occupation: "Ménagère", proof: "index",
      facts: [
        ["Naissance", "13 septembre 1860 à Isigny-sur-Mer", "index"],
        ["Métier", "Ménagère", "index"],
        ["Parents", "Léonard Frédéric Lebourgeois et Constance Eugénie Pacari, décédée en 1862", "index"]
      ],
      sources: "Round 4 ; mariage cité « AD14 vue 272/408 ».",
      notes: "" },

    { id: "edouard-leduc", name: "Édouard Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "11 septembre 1815, Torigny-sur-Vire", death: "12 juin 1901", places: "Torigny-sur-Vire",
      occupation: "Herbager, propriétaire", proof: "index",
      facts: [
        ["Naissance", "11 septembre 1815 à Torigny-sur-Vire", "index"],
        ["Décès", "12 juin 1901", "index"],
        ["Métier", "Herbager, propriétaire", "index"]
      ],
      sources: "nanybol1.",
      notes: "" },

    { id: "felicite-menant", name: "Félicité Constance Marie Menant", branch: "leduc", branches: ["leduc"],
      birth: "1819, Le Mesnil-Eury", death: "1887 ou 1919", places: "Le Mesnil-Eury",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "1819 à Le Mesnil-Eury", "index"],
        ["Décès", "1887, ou 1919 selon l'arbre", "index"]
      ],
      sources: "nanybol1.",
      notes: "Conflit de date de décès, à trancher sur acte." },

    { id: "joachim", name: "Joachim Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "1790, Canchy", death: "31 juillet 1865, Torigny-sur-Vire", places: "Canchy, Torigny-sur-Vire",
      occupation: "Marchand de bestiaux, propriétaire", proof: "index",
      facts: [
        ["Naissance", "1790 à Canchy", "index"],
        ["Décès", "31 juillet 1865 à Torigny-sur-Vire", "index"],
        ["Métier", "Marchand de bestiaux, propriétaire", "index"],
        ["Épouse", "Charlotte Marie Giard, décédée le 28 novembre 1871", "index"]
      ],
      sources: "nanybol1.",
      notes: "Grand-père d'Arthur Jacques Le Duc et de Georges Le Duc." },

    { id: "jacques-leduc", name: "Jacques Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "1758", death: "1806", places: "Canchy, Formigny",
      occupation: "", proof: "index",
      facts: [
        ["Dates", "1758-1806", "index"],
        ["Épouse", "Élisabeth Tallevast, née le 23 septembre 1757 à Formigny, morte le 18 janvier 1799 à Canchy", "index"]
      ],
      sources: "nanybol1.",
      notes: "Aucun métier n'est indiqué." },

    { id: "nicolas-jean", name: "Nicolas Jean Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "13 octobre 1721, Cavigny", death: "18 septembre 1775, Canchy", places: "Cavigny, Canchy",
      occupation: "Vitrier", proof: "index",
      facts: [
        ["Naissance", "13 octobre 1721 à Cavigny, hameau de Bahais", "index"],
        ["Décès", "18 septembre 1775 à Canchy", "index"],
        ["Métier", "Vitrier", "index"]
      ],
      sources: "nanybol1 ; naissance citée « AD50 vue 10/162 ».",
      notes: "" },

    { id: "jean-antoine", name: "Jean Antoine Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "13 mai 1691, Pont-Hébert", death: "2 juillet 1726, Cavigny", places: "Pont-Hébert, Cavigny",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "13 mai 1691 à Pont-Hébert, hameau d'Esglandes", "index"],
        ["Décès", "2 juillet 1726 à Cavigny, hameau de Bahais", "index"],
        ["Mariage", "21 juin 1720 à Esglandes, avec Anne Mesnildrieux ; il est qualifié « Monsieur »", "index"]
      ],
      sources: "nanybol1.",
      notes: "Le mariage est célébré par Nicolas Le Duc, prêtre d'Esglandes, dit frère ou parent." },

    { id: "jean-bas-rocher", name: "Jean Le Duc, sieur du Bas Rocher", branch: "leduc", branches: ["leduc"],
      birth: "", death: "", places: "",
      occupation: "", proof: "index",
      facts: [
        ["Qualité", "Sieur du Bas Rocher ; l'arbre porte aussi une mention « 1792 » inexpliquée", "index"],
        ["Épouse", "Marie Adam", "index"]
      ],
      sources: "nanybol1.",
      notes: "Dates et lieux de vie non donnés." },

    { id: "jullian", name: "Jullian Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "", death: "", places: "",
      occupation: "", proof: "h",
      facts: [
        ["Épouse", "Magdelaine Bucaille", "index"],
        ["Époque", "XVIIe siècle, selon l'hypothèse du rapport", "h"]
      ],
      sources: "nanybol1.",
      notes: "Dates et lieux inconnus." },

    { id: "albert-lachasse", name: "Albert Clément Lachasse", branch: "leduc", branches: ["leduc"],
      birth: "12 janvier 1858, Saint-Sauveur-Lendelin", death: "", places: "Saint-Sauveur-Lendelin",
      occupation: "Domestique, puis journalier", proof: "index",
      facts: [
        ["Naissance", "12 janvier 1858 au Pestils, Saint-Sauveur-Lendelin", "index"],
        ["Métier", "Domestique en 1886, journalier en 1887", "index"],
        ["Mariage", "3 octobre 1886 ; contrat chez Me Delalande", "index"]
      ],
      sources: "nanybol1.",
      notes: "" },

    { id: "maria-fauny", name: "Maria Joséphine Fauny", branch: "leduc", branches: ["leduc"],
      birth: "19 décembre 1864, Saint-Michel-de-la-Pierre", death: "", places: "Saint-Michel-de-la-Pierre",
      occupation: "Occupée au ménage", proof: "index",
      facts: [
        ["Naissance", "19 décembre 1864 à Saint-Michel-de-la-Pierre", "index"],
        ["Métier", "Occupée au ménage ; un relevé dit aussi cultivatrice pour Joséphine Marie Vallée, sa mère", "index"]
      ],
      sources: "nanybol1.",
      notes: "Le round 2 écrit « Maria Joséphine Fauny » ; le round 4 écrit « Marie Joséphine Fauny »." },

    { id: "marcel-dourver", name: "Marcel Victor Dourver", branch: "dourver", branches: ["dourver"],
      birth: "2 septembre 1898, Brest-Recouvrance", death: "25 décembre 1977, Brest", places: "Brest, Lambézellec, Fougères, Nancy",
      occupation: "Ajusteur, artilleur, représentant de commerce", proof: "acte",
      facts: [
        ["Naissance", "2 septembre 1898 à Brest-Recouvrance", "index"],
        ["Décès", "25 décembre 1977 à Brest, acte n° 2013", "index"],
        ["Matricule", "Table alphabétique de Brest, classe 1918, cote 1 R 1611, vue 12 : Marcel Victor, matricule 3041 ; le registre correspondant est 1 R 1606", "acte"],
        ["Citation", "Aucune citation ni décoration trouvée pour lui", "index"],
        ["Métiers", "Ajusteur en 1917 ; artilleur de 1917 à 1919, sous-lieutenant en 1919 ; représentant de commerce", "index"],
        ["Guerre 1939-1941", "Mobilisé en septembre 1939 au 50e RA à Fougères, prisonnier le 4 juin 1940, rapatrié en août 1941", "index"],
        ["Mariage", "26 novembre 1926 à Lambézellec, section Pilier-Rouge, avec Marie Josèphe Félicienne Le Coat", "index"]
      ],
      sources: "INSEE ; table militaire lue ; arbres scaumont et alaing44.",
      notes: "Sa présence à Nancy en 1928 n'est pas expliquée. L'hypothèse d'un déplacement lié à son métier de représentant de commerce reste une hypothèse.",
      archive: "brest-1918" },

    { id: "lecoat-marie", name: "Marie Josèphe Félicienne Le Coat", branch: "dourver", branches: ["dourver"],
      birth: "20 novembre 1906, Lambézellec", death: "22 mars 1997, Brest", places: "Lambézellec, Brest",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "20 novembre 1906 à Lambézellec", "index"],
        ["Décès", "22 mars 1997 à Brest, acte n° 570", "index"],
        ["Parents", "Joseph Marie Le Coat, négociant, et Anne Jeanne Marie Lalla, négociante", "index"],
        ["Mère d'Anne", "Hypothèse forte : mariage quatorze mois avant la naissance d'Anne, aucun autre mariage connu ; aucun arbre ne cite Anne", "h"]
      ],
      sources: "INSEE ; transcription CGF Recif reprise par alaing44.",
      notes: "Le même jour, Henri Dourver épousait Anne Joséphine Marie Le Coat." },

    { id: "etienne-marie", name: "Étienne Marie Dourver", branch: "dourver", branches: ["dourver"],
      birth: "11 juin 1866, Saint-Martin-des-Champs", death: "", places: "Saint-Martin-des-Champs, Brest",
      occupation: "Second maître fourrier de la Marine", proof: "index",
      facts: [
        ["Naissance", "11 juin 1866 à Saint-Martin-des-Champs", "index"],
        ["Métier", "2e maître fourrier de la Marine en 1895 ; dit retraité en 1926", "index"],
        ["Mariage", "26 novembre 1895 à Brest-Recouvrance, avec Jeanne Alexandrine Marie Corbineau", "index"],
        ["Parents", "Joseph Marie Dourver et Amélina Marie Jeanne Naux", "index"]
      ],
      sources: "Arbres concordants ; transcription CGF.",
      notes: "" },

    { id: "jeanne-corbineau", name: "Jeanne Alexandrine Marie Corbineau", branch: "dourver", branches: ["dourver"],
      birth: "10 juin 1877, Brest-Recouvrance", death: "", places: "Brest",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "10 juin 1877 à Brest-Recouvrance", "index"],
        ["Parents", "Constant Léopold Corbineau et Marie Jeanne Louise Malgorn", "index"]
      ],
      sources: "Arbres ; mariage de 1895.",
      notes: "Mineure en 1895. Aucun métier n'est indiqué." },

    { id: "joseph-dourver", name: "Joseph Marie Dourver", branch: "dourver", branches: ["dourver"],
      birth: "vers février-mars 1819", death: "24 décembre 1866, Saint-Martin-des-Champs / Morlaix", places: "Quimper, Fouesnant, Beg-Meil, Camaret-sur-Mer, Saint-Martin-des-Champs",
      occupation: "Douanier : préposé, sous-brigadier, patron", proof: "acte",
      facts: [
        ["Âge lu sur les extraits", "34 ans en mars 1853, 35 ans en février 1855, soit une naissance vers février-mars 1819", "acte"],
        ["Métier en 1853 et 1855", "Sous-brigadier des douanes au poste, puis au port, de Beg-Meil, Fouesnant", "acte"],
        ["Métier en 1847", "Préposé des douanes, domicilié à Quimper", "index"],
        ["Métier en 1860-1861", "Patron des douanes en 1860, sous-patron en 1861, à Camaret-sur-Mer", "index"],
        ["Décès", "24 décembre 1866 ; les rapports écrivent Morlaix et Saint-Martin-des-Champs", "index"],
        ["Épouse", "Marie Jeanne Naux, dite aussi Amélina ou Marie Jeanne Amélina", "acte"]
      ],
      sources: "Extraits Léonore de 1853 et 1855 ; arbres cbonnal, jmignon2, depgn65209.",
      notes: "Un Joseph Marie né le 7 janvier 1819 à Carantec est un candidat non prouvé : il aurait 36 ans en février 1855, alors que l'acte dit 35 ans. Les parents restent inconnus." },

    { id: "amelina", name: "Amélina Marie Jeanne Naux", branch: "dourver", branches: ["dourver"],
      birth: "1er mars 1828, Plouarzel", death: "16 juillet 1923, Lanildut", places: "Plouarzel, Fouesnant, Camaret-sur-Mer, Lanildut",
      occupation: "Ménagère", proof: "acte",
      facts: [
        ["Nom et âge sur les extraits", "Marie Jeanne Naux, 25 ans en 1853, 26 ans en 1855", "acte"],
        ["Naissance", "1er mars 1828 au Rubian, Plouarzel", "index"],
        ["Décès", "16 juillet 1923 à Lanildut", "index"],
        ["Métier", "Ménagère à Camaret en 1860-1861", "index"],
        ["Parents", "Étienne Naux et Reine Nicole Robert", "index"]
      ],
      sources: "Extraits de naissance de ses fils ; arbre grangerthomas.",
      notes: "En 1895, elle est dite domiciliée à Lanildut. Le mariage avec Joseph Marie est relevé à Lanildut, date exacte non lue ; la naissance d'une fille en juin 1850 conduit à placer ce mariage vers 1849 ou avant, par hypothèse." },

    { id: "etienne-naux", name: "Étienne Naux", branch: "dourver", branches: ["dourver"],
      birth: "19 mars 1774, Esnon", death: "entre 1838 et 1858, Porspoder", places: "Esnon, Brest, Porspoder, Plouarzel",
      occupation: "Canonnier de marine, lieutenant des Douanes royales", proof: "index",
      facts: [
        ["Naissance", "19 mars 1774 à Esnon (Yonne) ; baptême le 20 mars 1774", "index"],
        ["Décès", "À Porspoder, entre 1838 et 1858", "index"],
        ["Métiers", "Canonnier de marine ; lieutenant des Douanes royales au poste de Port-Paul ; douanier", "index"],
        ["Mariage", "26 janvier 1807 à Brest, avec Reine Nicole Robert", "index"]
      ],
      sources: "Arbre grangerthomas.",
      notes: "Famille d'origine de l'Yonne. Le mécanisme de l'arrivée à Brest, par la Marine ou les Douanes, est une hypothèse." },

    { id: "reine-robert", name: "Reine Nicole Robert", branch: "dourver", branches: ["dourver"],
      birth: "25 novembre 1785, Brest", death: "entre 1858 et 1887, Brest", places: "Brest",
      occupation: "", proof: "index",
      facts: [
        ["Naissance", "25 novembre 1785 à Brest ; baptême à Saint-Louis le 26 novembre 1785", "index"],
        ["Décès", "À Brest, entre 1858 et 1887", "index"]
      ],
      sources: "grangerthomas.",
      notes: "" },

    { id: "sidroine", name: "Sidroine Naux", branch: "dourver", branches: ["dourver"],
      birth: "1727, Brienon-sur-Armançon", death: "après 1774, Esnon", places: "Brienon-sur-Armançon, Esnon",
      occupation: "Domestique", proof: "index",
      facts: [
        ["Naissance", "1727 à Brienon-sur-Armançon", "index"],
        ["Métier", "Domestique", "index"],
        ["Mariages", "Marie Catherine Ythier à Migennes le 13 juillet 1751 ; Marguerite Moucheron à Esnon le 27 octobre 1766", "index"]
      ],
      sources: "grangerthomas.",
      notes: "Le rapport ne précise pas laquelle des deux épouses est la mère d'Étienne." },

    { id: "constant", name: "Constant Léopold Corbineau", branch: "dourver", branches: ["dourver"],
      birth: "16 juin 1836, Brest", death: "22 août 1892, Brest-Recouvrance", places: "Brest",
      occupation: "Second maître de timonerie", proof: "index",
      facts: [
        ["Naissance", "16 juin 1836 à Brest", "index"],
        ["Décès", "22 août 1892 à Brest-Recouvrance", "index"],
        ["Métier", "Second maître de timonerie", "index"],
        ["Mariages", "Marie Catherine Giard le 24 février 1862 ; Marie Jeanne Louise Malgorn le 7 octobre 1875", "index"]
      ],
      sources: "Arbre jcoat.",
      notes: "" },

    { id: "malgorn-marie", name: "Marie Jeanne Louise Malgorn", branch: "dourver", branches: ["dourver"],
      birth: "4 août 1850, Lambézellec", death: "5 mai 1939, Brest", places: "Lambézellec, Brest",
      occupation: "Pensionnée de la Marine", proof: "index",
      facts: [
        ["Naissance", "4 août 1850 à Lambézellec", "index"],
        ["Décès", "5 mai 1939 à Brest", "index"],
        ["Qualité", "Pensionnée de la Marine", "index"],
        ["Parents", "Jean Malgorn et Marie Catherine Le Balch", "index"]
      ],
      sources: "jcoat.",
      notes: "" },

    { id: "jean-malgorn", name: "Jean Malgorn", branch: "dourver", branches: ["dourver"],
      birth: "29 octobre 1811, Plouénan", death: "3 juin 1882, Brest", places: "Plouénan, Brest",
      occupation: "Journalier aux vivres, puis sergent de ville", proof: "index",
      facts: [
        ["Naissance", "29 octobre 1811 à Plouénan", "index"],
        ["Décès", "3 juin 1882 à Brest", "index"],
        ["Métier", "Journalier aux vivres dans la Royale, puis sergent de ville", "index"],
        ["Mariage", "9 octobre 1849 à Brest", "index"]
      ],
      sources: "jcoat.",
      notes: "La lignée Malgorn remonte à Paul Malgorn, vers 1652, cultivateur à Plouénan pour Alain et Jacques." },

    { id: "victor-dourver", name: "Victor Marie Dourver", branch: "dourver", branches: ["dourver"],
      birth: "11 mars 1853, Fouesnant", death: "décembre 1954", places: "Fouesnant, Beg-Meil, Lanildut",
      occupation: "Officier de marine, capitaine de frégate", proof: "acte",
      facts: [
        ["Naissance", "11 mars 1853, vers quatre heures du soir, chez ses parents ; le père est alors sous-brigadier des douanes au poste de Beg-Meil", "acte"],
        ["Décès", "Décembre 1954, à 101 ans", "index"],
        ["Carrière", "Mousse en 1866, premier maître timonier en 1878, lieutenant de vaisseau en 1888, capitaine de frégate", "index"],
        ["Légion d'honneur", "Chevalier par décret du 12 juillet 1893, reçu à Brest le 5 août 1893 ; officier par décret du 29 décembre 1907, alors capitaine de frégate et directeur du Service de la Flotte à Sidi-Abdallah, reçu à Bizerte le 27 janvier 1908", "acte"],
        ["Campagnes", "Mousse le 29 mars 1866 ; campagnes de 1870-71, mers de Chine, Madagascar, expédition des Marquises en 1873, tour du monde sur le Tage ; commandant du Condor en Crète en 1905", "acte"],
        ["Observations", "Félicitations ministérielles en septembre 1890, avril 1894 et juillet 1905 ; remerciements ministériels en juin 1897", "acte"],
        ["Centenaire", "Le dossier porte le tampon « CENTENAIRE – déc. 1954 »", "acte"],
        ["Mariage", "9 septembre 1883 à Lanildut, avec Marie Sidonie Quivoron", "index"]
      ],
      sources: "Extrait de naissance du dossier Léonore 120428 ; état de services lu selon le rapport des citations ; arbre scaumont.",
      notes: "Oncle de Marcel Victor Dourver. Aucune photographie dans le dossier Léonore. Le rapport des citations écrit aussi « Bec-Meil » et le témoin « François Coquiron » ; la transcription du site suit l'image fournie.",
      archive: "victor" },

    { id: "louis-desire", name: "Louis Désiré Marie Dourver", branch: "dourver", branches: ["dourver"],
      birth: "1er février 1855, Fouesnant", death: "13 décembre 1947, Lanildut", places: "Fouesnant, Beg-Meil, Lanildut, Brest",
      occupation: "Officier de marine, lieutenant de vaisseau", proof: "acte",
      facts: [
        ["Naissance", "1er février 1855, environ neuf heures du soir, chez ses parents ; le père est alors sous-brigadier des douanes au port de Beg-Meil", "acte"],
        ["Décès", "13 décembre 1947 à Lanildut", "index"],
        ["Carrière", "Mousse en 1868, médaille militaire en 1884, enseigne de vaisseau en 1886, lieutenant de vaisseau en 1891", "index"],
        ["Médaille militaire", "Décret du 8 juillet 1884, alors premier maître de timonerie sur le Trident", "acte"],
        ["Légion d'honneur", "Chevalier par décret du 11 juillet 1895, reçu à Toulon le 28 juillet 1895 à bord du Neptune", "acte"],
        ["Mariage", "23 septembre 1888 à Lanildut, avec Marie Émilie Masson", "index"]
      ],
      sources: "Extrait de naissance du dossier Léonore 120426 ; dossier lu selon le rapport des citations ; arbre scaumont.",
      archive: "louis-desire",
      notes: "La fonction de sous-directeur d'une école des pupilles de la Nation à Brest en 1904 est signalée avec une date à vérifier, l'appellation datant de 1917. Le round 3 écrit « Marie Émilie Masson » ; le round 2 écrivait « Marie Émile Masson »." },

    { id: "henri-dourver", name: "Henri Étienne Marie Dourver", branch: "dourver", branches: ["dourver"],
      birth: "29 mai 1897, Brest-Recouvrance", death: "23 septembre 1987, Landunvez", places: "Brest, Paris, Landunvez",
      occupation: "Artilleur, puis commis", proof: "index",
      facts: [
        ["Naissance", "29 mai 1897 à Brest-Recouvrance", "index"],
        ["Décès", "23 septembre 1987 à Landunvez, acte n° 21", "index"],
        ["Métier", "Étudiant en 1915 ; artilleur engagé volontaire de 1915 à 1919, brigadier téléphoniste, croix de guerre ; commis à la Société du Gaz à Paris", "index"]
      ],
      sources: "INSEE ; arbres.",
      notes: "Frère de Marcel Victor." },

    { id: "joseph-arthur", name: "Joseph Victor Arthur Dourver", branch: "dourver", branches: ["dourver"],
      birth: "11 août 1884, Lanildut", death: "23 mai 1951, Toulouse", places: "Lanildut, Fontainebleau, Brest, Toulouse",
      occupation: "Capitaine d'artillerie, maire de Lanildut", proof: "imprime",
      facts: [
        ["Naissance", "11 août 1884 à Lanildut, Kerdréver", "imprime"],
        ["Décès", "23 mai 1951 à Toulouse", "imprime"],
        ["Métier", "Officier d'artillerie ; blessé en août 1916 et en avril 1917, par gaz", "index"],
        ["Décoration", "Croix de guerre avec deux étoiles de bronze et une étoile de vermeil ; les libellés des citations n'ont pas été retrouvés", "index"],
        ["Mandat", "Président de la délégation spéciale de Lanildut en 1944-1945, puis maire de 1945 à 1947", "imprime"]
      ],
      sources: "Wikipédia, article Lanildut ; arbre scaumont.",
      notes: "Fils de Victor Marie Dourver, donc cousin de Marcel." },

    { id: "pierre-leroux", name: "Pierre François Marie Leroux", branch: "juhue", branches: ["juhue"],
      birth: "16 novembre 1846, Le Teilleul", death: "", places: "Le Teilleul, Saint-Jean-du-Corail",
      occupation: "Cultivateur", proof: "index",
      facts: [
        ["Naissance", "16 novembre 1846 au Teilleul", "index"],
        ["Métier", "Cultivateur", "index"],
        ["Mariage", "23 avril 1870 à Saint-Jean-du-Corail, avec Marie Louise Françoise Lerichehomme", "index"]
      ],
      sources: "genea50com.",
      notes: "" },

    { id: "lerichehomme", name: "Marie Louise Françoise Lerichehomme", branch: "juhue", branches: ["juhue"],
      birth: "23 juillet 1841, Husson", death: "", places: "Husson",
      occupation: "Cultivatrice", proof: "index",
      facts: [
        ["Naissance", "23 juillet 1841 à Husson", "index"],
        ["Métier", "Cultivatrice", "index"],
        ["Parents", "Jean Henri Louis Lerichehomme, laboureur, et Gillette Anne Jehan", "index"]
      ],
      sources: "genea50com.",
      notes: "Graphies Lerichomme, Le Richomme." },

    { id: "francois-henri", name: "François Henri Leroux", branch: "juhue", branches: ["juhue"],
      birth: "16 décembre 1819, Husson", death: "8 mars 1898, Sainte-Marie-du-Bois", places: "Husson, Sainte-Marie-du-Bois",
      occupation: "Couvreur, laboureur", proof: "index",
      facts: [
        ["Naissance", "16 décembre 1819 à Husson ; nanybol1 donne une naissance vers 1811, le rapport retient 1819", "index"],
        ["Décès", "8 mars 1898 à La Loussaudière, Sainte-Marie-du-Bois", "index"],
        ["Métier", "Couvreur, laboureur", "index"]
      ],
      sources: "genea50com.",
      notes: "" },

    { id: "charles-hamon", name: "Charles François Hamon", branch: "juhue", branches: ["juhue"],
      birth: "14 mars 1805, Barenton", death: "24 août 1867, Barenton", places: "Barenton",
      occupation: "Cultivateur", proof: "index",
      facts: [
        ["Naissance", "14 mars 1805 à Barenton", "index"],
        ["Décès", "24 août 1867 à Barenton", "index"],
        ["Métier", "Cultivateur", "index"]
      ],
      sources: "nanybol1, genea50com.",
      notes: "" },

    { id: "joseph-lecoat", name: "Joseph Marie Le Coat", branch: "dourver", branches: ["dourver"],
      birth: "29 octobre 1871, Porspoder", death: "10 juin 1919, Lambézellec", places: "Porspoder, Lambézellec",
      occupation: "Négociant", proof: "index",
      facts: [
        ["Naissance", "29 octobre 1871 à Porspoder", "index"],
        ["Décès", "10 juin 1919 à Lambézellec", "index"],
        ["Métier", "Négociant", "index"]
      ],
      sources: "alaing44.",
      notes: "" },

    { id: "lalla-anne", name: "Anne Jeanne Marie Lalla", branch: "dourver", branches: ["dourver"],
      birth: "24 novembre 1879, Porspoder", death: "3 novembre 1951, Brest", places: "Porspoder, Brest",
      occupation: "Négociante", proof: "index",
      facts: [
        ["Naissance", "24 novembre 1879 à Porspoder", "index"],
        ["Décès", "3 novembre 1951 à Brest ; scaumont écrit le 3 novembre", "index"],
        ["Métier", "Négociante", "index"],
        ["Parents", "Pierre Marie Lalla, capitaine au commerce, et Marie Françoise Honorine Allançon, institutrice", "index"]
      ],
      sources: "alaing44, scaumont.",
      notes: "" },

    { id: "pierre-lalla", name: "Pierre Marie Lalla", branch: "dourver", branches: ["dourver"],
      birth: "5 mars 1836, Porspoder", death: "16 juin 1882, Porspoder", places: "Porspoder",
      occupation: "Capitaine au commerce", proof: "index",
      facts: [
        ["Naissance", "5 mars 1836 à Porspoder", "index"],
        ["Décès", "16 juin 1882 à Kerveoc, Porspoder", "index"],
        ["Métier", "Capitaine au commerce", "index"]
      ],
      sources: "scaumont.",
      notes: "Aucun article de presse ni rôle d'équipage n'a été retrouvé." },

    { id: "honorine", name: "Marie Françoise Honorine Allançon", branch: "dourver", branches: ["dourver"],
      birth: "19 août 1843, Porspoder", death: "8 novembre 1910, Lambézellec", places: "Porspoder, Lambézellec",
      occupation: "Institutrice, demi-soldière de la marine", proof: "index",
      facts: [
        ["Naissance", "19 août 1843 à Porspoder", "index"],
        ["Décès", "8 novembre 1910 à Lambézellec, Pilier-Rouge", "index"],
        ["Métier", "Institutrice ; demi-soldière de la marine", "index"]
      ],
      sources: "Arbres cités au round 2.",
      notes: "" },

    { id: "michel-prat", name: "Michel Marie Prat", branch: "dourver", branches: ["dourver"],
      birth: "30 septembre 1811, Porspoder", death: "6 mars 1895", places: "Porspoder",
      occupation: "Maître au cabotage, conseiller municipal", proof: "index",
      facts: [
        ["Naissance", "30 septembre 1811 à Porspoder", "index"],
        ["Décès", "6 mars 1895", "index"],
        ["Métier", "Mousse de 1826 à 1831, matelot de 1831 à 1832, second maître puis maître au cabotage de 1832 à 1836, conseiller municipal", "index"]
      ],
      sources: "scaumont.",
      notes: "La lignée Prat remonte à Jean Prat, marchand, vers 1648, et à Budoc Prat, honorable marchand à Lanildut." },

    { id: "arthur", name: "Arthur Jacques Le Duc", branch: "leduc", branches: ["leduc"],
      birth: "27 mars 1848, Torigny-sur-Vire", death: "14 février 1918, Antibes", places: "Torigny-sur-Vire, Asnières-en-Bessin, Caen, Antibes",
      occupation: "Sculpteur, maire, conseiller général", proof: "imprime",
      facts: [
        ["Naissance", "27 mars 1848 à Torigny-sur-Vire", "imprime"],
        ["Décès", "14 février 1918 à Antibes", "imprime"],
        ["Métier", "Sculpteur", "imprime"],
        ["Mandats", "Maire d'Asnières-en-Bessin dès 1893 ; conseiller général d'Isigny de 1904 à 1918", "imprime"],
        ["Distinction", "Chevalier de la Légion d'honneur en 1906", "imprime"],
        ["Parenté", "Fils de Charles Le Duc, notaire, et de Maria Le More ; petit-fils de Joachim Le Duc ; cousin germain de Georges Le Duc", "index"]
      ],
      sources: "Wikimanche ; Wikipédia ; arbre nanybol1 pour la parenté.",
      notes: "Il n'est pas un ancêtre direct de Mathieu. La planche fournie porte son nom ; l'identification du portrait avec le sculpteur repose sur ce titre. Le buste photographié est celui de sa tombe au cimetière Saint-Gabriel à Caen." },

    { id: "etienne-henry-naux", name: "Étienne Henry Naux", branch: "dourver", branches: ["dourver"],
      birth: "1er mars 1838, Porspoder", death: "26 janvier 1897", places: "Porspoder",
      occupation: "Pilote de la flotte de première classe", proof: "acte",
      facts: [
        ["Métier", "Pilote de la flotte de première classe", "acte"],
        ["Légion d'honneur", "Chevalier par décret du 3 mai 1889, reçu le 23 juin 1889 à bord de l'aviso l'Élan", "acte"],
        ["Parenté", "Présenté comme parent proche, collatéral, de l'épouse d'Amélina ; le degré exact n'est pas établi dans ce dossier", "index"]
      ],
      sources: "Rapport des citations militaires, dossier Léonore lu sur images ; phase 4.",
      notes: "Il n'est pas placé comme ancêtre direct." },

    { id: "adrien-naux", name: "Adrien Henry Naux", branch: "dourver", branches: ["dourver"],
      birth: "", death: "Mort en Crimée, date non retrouvée", places: "",
      occupation: "Capitaine", proof: "index",
      facts: [
        ["Métier", "Capitaine", "index"],
        ["Mort", "Dit mort en Crimée ; date et circonstances non retrouvées", "index"],
        ["Parenté", "Présenté comme parent proche, collatéral, de l'épouse", "index"]
      ],
      sources: "Phase 4 ; notice Léonore 276003, dossier non ouvert.",
      notes: "Ne pas le confondre avec Étienne Henry Naux." },

    { id: "mathieu-lalla", name: "Mathieu Lalla", branch: "dourver", branches: ["dourver"],
      birth: "16 septembre 1801, Porspoder", death: "19 août 1888", places: "Porspoder",
      occupation: "Capitaine au cabotage", proof: "index",
      facts: [
        ["Naissance", "16 septembre 1801 à Porspoder", "index"],
        ["Décès", "19 août 1888", "index"],
        ["Métier", "Capitaine au cabotage", "index"],
        ["Service", "L'arbre dit qu'il a servi sur une poudrière de l'État en 1812 et qu'il est médaillé de Sainte-Hélène", "index"],
        ["Âge", "Né en 1801, il aurait eu onze ans en 1812 : date, âge ou identité à vérifier", "h"]
      ],
      sources: "Arbre scaumont ; rapport des citations militaires.",
      notes: "Père de Pierre Marie Lalla." }
  ],

  lineages: [
    {
      id: "juhue",
      title: "Branche Juhué et Leroux",
      intro: "Du Mortainais et du Passais jusqu'à Oisseau, puis Barenton et Mortain. La chaîne au-dessus de Jean Anne reste en partie hypothétique.",
      generations: [
        { label: "Mathieu", ids: ["mathieu"] },
        { label: "Parents", ids: ["daniel"] },
        { label: "Grands-parents", ids: ["louis-albert"] },
        { label: "Arrière-grands-parents", ids: ["louis-marie", "sidonie"] },
        { label: "4e génération", ids: ["emile", "philomene", "pierre-leroux", "lerichehomme"] },
        { label: "5e génération", ids: ["jean-mathurin", "francoise-leroux", "charles-hamon", "francois-henri"] },
        { label: "6e génération", ids: ["jean-anne", "jeanne-mottier"] },
        { label: "7e génération", ids: ["francois-juhe", "jeanne-guymond"] },
        { label: "8e génération, proposée", ids: ["francois-rene"] },
        { label: "9e et 10e, proposées", ids: ["marin", "olivier"] }
      ]
    },
    {
      id: "leduc",
      title: "Branche Le Duc et Lachasse",
      intro: "De Carentan et du Cotentin jusqu'à Cavigny, Canchy et Torigny. La lignée Le Duc atteint le XVIIe siècle par les arbres, avec des dates encore lacunaires.",
      generations: [
        { label: "Mathieu", ids: ["mathieu"] },
        { label: "Parents", ids: ["daniel"] },
        { label: "Grands-parents", ids: ["renee"] },
        { label: "Arrière-grands-parents", ids: ["rene-leduc", "lachasse-marie"] },
        { label: "4e génération", ids: ["georges-leduc", "felicite-lebourgeois", "albert-lachasse", "maria-fauny"] },
        { label: "5e génération", ids: ["edouard-leduc", "felicite-menant"] },
        { label: "6e génération", ids: ["joachim"] },
        { label: "7e génération", ids: ["jacques-leduc"] },
        { label: "8e génération", ids: ["nicolas-jean"] },
        { label: "9e génération", ids: ["jean-antoine"] },
        { label: "10e et 11e", ids: ["jean-bas-rocher", "jullian"] },
        { label: "Cousin", ids: ["arthur"] }
      ]
    },
    {
      id: "morvan",
      title: "Branche Morvan",
      intro: "La branche s'arrête à Julien Morvan : parents, métier et séjour marocain n'ont pas été trouvés.",
      generations: [
        { label: "Mathieu", ids: ["mathieu"] },
        { label: "Parents", ids: ["aude"] },
        { label: "Grands-parents", ids: ["julien", "anne"] }
      ]
    },
    {
      id: "dourver",
      title: "Branche Dourver et alliances bretonnes",
      intro: "Douanes, Marine et cabotage, de l'Yonne à Brest, Fouesnant, Lanildut et Porspoder. Les lignées Malgorn, Prat et Allançon remontent au XVIIe siècle dans les arbres.",
      generations: [
        { label: "Mathieu", ids: ["mathieu"] },
        { label: "Parents", ids: ["aude"] },
        { label: "Grands-parents", ids: ["anne"] },
        { label: "Arrière-grands-parents", ids: ["marcel-dourver", "lecoat-marie"] },
        { label: "4e génération", ids: ["etienne-marie", "jeanne-corbineau", "joseph-lecoat", "lalla-anne", "henri-dourver"] },
        { label: "5e génération", ids: ["joseph-dourver", "amelina", "constant", "malgorn-marie", "pierre-lalla", "honorine"] },
        { label: "6e génération", ids: ["etienne-naux", "reine-robert", "jean-malgorn", "michel-prat"] },
        { label: "7e génération", ids: ["sidroine"] },
        { label: "Oncles et cousin", ids: ["victor-dourver", "louis-desire", "joseph-arthur"] },
        { label: "Parents Naux et Lalla", ids: ["etienne-henry-naux", "adrien-naux", "mathieu-lalla"] }
      ]
    }
  ],

  places: [
    { name: "Caen", lat: 49.1829, lng: -0.3707, zone: "normandie", branches: ["juhue", "leduc"], events: ["Naissance de Mathieu Juhué, 16 avril 1983.", "Tombe d'Arthur Jacques Le Duc au cimetière Saint-Gabriel ; mariage d'Arthur à Caen le 4 octobre 1881."] },
    { name: "Mortain", lat: 48.6486, lng: -0.9389, zone: "normandie", branches: ["juhue"], events: ["Naissances de Louis Albert Marie Juhué (1900), Marcel (1903), Édouard (1906) et Maurice (1910).", "Louis Marie Juhué, cafetier en 1927 ; décès de Louis Marie en 1947 et de Sidonie Leroux en 1953, selon les arbres.", "Décès d'Édouard Alphonse Roger Juhué en 2000."] },
    { name: "Coulouvray-Boisbenâtre", lat: 48.783, lng: -1.078, zone: "normandie", branches: ["juhue"], events: ["Louis Albert Marie Juhué, directeur de l'école de garçons à partir d'octobre 1934, et résistant.", "Naissance de Daniel Juhué, 11 mai 1938."] },
    { name: "Carentan", lat: 49.3033, lng: -1.2486, zone: "normandie", branches: ["leduc"], events: ["Naissance de Renée Marie Le Duc, 28 décembre 1910.", "Marie Eugénie Joséphine Lachasse, institutrice à Carentan.", "Transcription du décès de René Le Duc, 13 mars 1917 ; nom inscrit au monument aux morts."] },
    { name: "Oisseau", lat: 48.348, lng: -0.672, zone: "normandie", branches: ["juhue"], events: ["Naissance d'Émile Désiré Juhué, 19 septembre 1829.", "Jean Mathurin Juhué, menuisier, domicilié au bourg en 1829.", "Naissance de Florence Françoise Juhué, 29 janvier 1830, selon un arbre."] },
    { name: "Moulines", lat: 48.556, lng: -0.871, zone: "normandie", branches: ["juhue"], events: ["Naissance proposée de François Juhé, 27 septembre 1737.", "François René Juhé, journalier, 1712-1768.", "Marin Juhé, mort à Moulines en 1743."] },
    { name: "Torchamp", lat: 48.533, lng: -0.758, zone: "normandie", branches: ["juhue"], events: ["Décès de François Juhué, 13 juin 1806, au Bourg.", "Naissance de Jeanne Renée Françoise Juhé, 20 septembre 1777."] },
    { name: "Villechien", lat: 48.583, lng: -0.908, zone: "normandie", branches: ["juhue"], events: ["Naissance de Marin Juhé, 23 février 1673, selon mbeaulaton2."] },
    { name: "Condé-sur-Vire", lat: 49.051, lng: -1.037, zone: "normandie", branches: ["leduc"], events: ["Naissance de René Le Duc, 11 octobre 1881, à La Mautelière."] },
    { name: "Asnières-en-Bessin", lat: 49.348, lng: -0.948, zone: "normandie", branches: ["leduc"], events: ["Arthur Jacques Le Duc, maire dès 1893."] },
    { name: "Torigny-les-Villes", lat: 49.036, lng: -0.981, zone: "normandie", branches: ["leduc"], events: ["Anciennement Torigny-sur-Vire ou Torigni-sur-Vire.", "Naissance d'Édouard Le Duc en 1815 ; décès de Joachim Le Duc en 1865.", "Naissance d'Arthur Jacques Le Duc en 1848.", "Georges Le Duc, cultivateur en 1880."] },
    { name: "Barenton", lat: 48.599, lng: -0.832, zone: "normandie", branches: ["juhue"], events: ["Naissance de Louis Marie Juhué en 1871 ; décès d'Émile Désiré en 1871.", "Philomène Hamon, née en 1839 ; mariage de 1859.", "Françoise Henriette Leroux, née en 1797, morte en 1868.", "Piste historique : famille Juhé possessionnée à Barenton au XVe siècle, sans lien établi avec cette lignée."] },
    { name: "Husson", lat: 48.606, lng: -0.862, zone: "normandie", branches: ["juhue"], events: ["Naissance de Sidonie Leroux en 1872.", "Naissance de Marie Louise Françoise Lerichehomme en 1841.", "Naissance de François Henri Leroux en 1819."] },
    { name: "Bion", lat: 48.638, lng: -0.908, zone: "normandie", branches: ["juhue"], events: ["Mariage de Louis Marie Juhué et Sidonie Leroux, 28 septembre 1896."] },
    { name: "Saint-Cyr-du-Bailleul", lat: 48.568, lng: -0.802, zone: "normandie", branches: ["juhue"], events: ["Naissance de Jean Mathurin Juhué en 1803 selon les arbres ; l'acte de 1829 porte « St Cir du Bail… ».", "Mariage de 1828 ; décès de Jean Anne en 1826."] },
    { name: "Savigny-le-Vieux", lat: 48.516, lng: -1.048, zone: "normandie", branches: ["juhue"], events: ["Naissance de Jean Anne Juhué en 1765.", "Naissance de Michel Juhé en 1764, selon des arbres."] },
    { name: "Passais", lat: 48.519, lng: -0.756, zone: "normandie", branches: ["juhue"], events: ["Second mariage de Jean Anne, 19 janvier 1799, patronyme écrit « Juhés »."] },
    { name: "Granville", lat: 48.838, lng: -1.597, zone: "normandie", branches: ["juhue", "leduc"], events: ["Décès de Louis Albert Marie Juhué en 1981.", "Décès de Renée Marie Le Duc en 2005."] },
    { name: "Cuves", lat: 48.728, lng: -1.118, zone: "normandie", branches: ["juhue"], events: ["Louis Albert nommé instituteur à Cuves le 28 juillet 1934."] },
    { name: "Saint-Jean-du-Corail", lat: 48.641, lng: -0.948, zone: "normandie", branches: ["juhue"], events: ["Louis Marie, cultivateur en 1896.", "Mariage Leroux × Lerichehomme, 23 avril 1870.", "Baptême de Guillaume Laurent Hamon en 1763."] },
    { name: "Le Teilleul", lat: 48.538, lng: -0.872, zone: "normandie", branches: ["juhue"], events: ["Naissance de Pierre François Marie Leroux en 1846.", "Mariage Leroux × Mongodin en 1844."] },
    { name: "Sainte-Marie-du-Bois", lat: 48.516, lng: -0.822, zone: "normandie", branches: ["juhue"], events: ["Décès de François Henri Leroux en 1898.", "Naissance de Marie Jeanne Françoise Mongodin en 1820."] },
    { name: "Romagny", lat: 48.639, lng: -0.966, zone: "normandie", branches: ["juhue"], events: ["Mariage Lerichehomme × Jehan, 27 octobre 1831."] },
    { name: "Saint-Sauveur-Lendelin", lat: 49.13, lng: -1.412, zone: "normandie", branches: ["leduc"], events: ["Naissance de Marie Eugénie Joséphine Lachasse en 1887.", "Naissance d'Albert Clément Lachasse en 1858."] },
    { name: "Saint-Hilaire-Petitville", lat: 49.296, lng: -1.221, zone: "normandie", branches: ["leduc"], events: ["Mariage de René Le Duc et Marie Eugénie Lachasse, 4 février 1910."] },
    { name: "Le Mesnil-Eury", lat: 49.148, lng: -1.278, zone: "normandie", branches: ["leduc"], events: ["Naissance de Georges Le Duc en 1852.", "Félicité Constance Marie Menant, née en 1819."] },
    { name: "Isigny-sur-Mer", lat: 49.318, lng: -1.103, zone: "normandie", branches: ["leduc"], events: ["Naissance de Félicité Constance Lebourgeois en 1860.", "Arthur Jacques Le Duc, conseiller général d'Isigny de 1904 à 1918."] },
    { name: "Les Oubeaux", lat: 49.304, lng: -1.048, zone: "normandie", branches: ["leduc"], events: ["Mariage de Georges Le Duc et Félicité Lebourgeois, 14 septembre 1880."] },
    { name: "Giéville", lat: 49.048, lng: -1.098, zone: "normandie", branches: ["leduc"], events: ["Décès de Marie Eugénie Joséphine Lachasse, date non précisée."] },
    { name: "Saint-Côme-du-Mont", lat: 49.333, lng: -1.268, zone: "normandie", branches: ["leduc"], events: ["René Le Duc, employé de commerce en 1901."] },
    { name: "Canchy", lat: 49.318, lng: -0.978, zone: "normandie", branches: ["leduc"], events: ["Naissance de Joachim Le Duc en 1790.", "Décès de Nicolas Jean Le Duc, vitrier, en 1775."] },
    { name: "Cavigny", lat: 49.178, lng: -1.048, zone: "normandie", branches: ["leduc"], events: ["Naissance de Nicolas Jean Le Duc en 1721.", "Décès de Jean Antoine Le Duc en 1726."] },
    { name: "Pont-Hébert", lat: 49.168, lng: -1.133, zone: "normandie", branches: ["leduc"], events: ["Naissance de Jean Antoine Le Duc en 1691, au hameau d'Esglandes."] },
    { name: "Notre-Dame-du-Touchet", lat: 48.578, lng: -0.848, zone: "normandie", branches: ["juhue"], events: ["Mariage de Marin Juhé et Jeanne Loisel en 1695.", "Décès d'Olivier Juhé en 1700.", "Naissance de Marie Perrine Juhé en 1780."] },
    { name: "Gorron", lat: 48.411, lng: -0.813, zone: "normandie", branches: ["juhue"], events: ["Décès de Florence Françoise Juhué en 1911, selon un arbre."] },
    { name: "Brest", lat: 48.3904, lng: -4.4861, zone: "bretagne", branches: ["dourver", "morvan"], events: ["Naissance de Marcel Victor Dourver en 1898 à Recouvrance ; décès en 1977.", "Mariage Dourver × Corbineau en 1895.", "Naissance de Julien Morvan en 1927 à Lambézellec ; décès de Julien en 2005.", "Table alphabétique militaire de 1918, matricule 3041.", "Mariage d'Étienne Naux en 1807."] },
    { name: "Lambézellec", lat: 48.404, lng: -4.492, zone: "bretagne", branches: ["dourver", "morvan"], events: ["Naissance de Julien Morvan en 1927.", "Naissance de Marie Josèphe Félicienne Le Coat en 1906.", "Mariage Dourver × Le Coat, 26 novembre 1926, section Pilier-Rouge.", "Naissance de Marie Jeanne Louise Malgorn en 1850."] },
    { name: "Fouesnant", lat: 47.893, lng: -4.012, zone: "bretagne", branches: ["dourver"], events: ["Naissances de Victor Marie Dourver (1853) et Louis Désiré Marie Dourver (1855).", "Joseph Marie Dourver, sous-brigadier des douanes."] },
    { name: "Beg-Meil", lat: 47.856, lng: -3.978, zone: "bretagne", branches: ["dourver"], events: ["Poste, puis port, des douanes où sert Joseph Marie Dourver en 1853 et 1855.", "Naissance de Marie Josèphe Désirée Dourver, 18 juin 1850."] },
    { name: "Camaret-sur-Mer", lat: 48.276, lng: -4.596, zone: "bretagne", branches: ["dourver"], events: ["Joseph Marie Dourver, patron puis sous-patron des douanes en 1860-1861.", "Naissances et décès de deux enfants du couple en 1860-1863."] },
    { name: "Lanildut", lat: 48.474, lng: -4.745, zone: "bretagne", branches: ["dourver"], events: ["Décès d'Amélina Naux en 1923 et de Louis Désiré Marie Dourver en 1947.", "Mariages des oncles Victor et Louis en 1883 et 1888.", "Joseph Victor Arthur Dourver, maire de 1945 à 1947.", "Mariage Dourver × Naux relevé à Lanildut."] },
    { name: "Plouarzel", lat: 48.434, lng: -4.728, zone: "bretagne", branches: ["dourver"], events: ["Naissance d'Amélina Marie Jeanne Naux en 1828, au Rubian.", "Origine de la lignée Allançon."] },
    { name: "Quimper", lat: 47.996, lng: -4.097, zone: "bretagne", branches: ["dourver"], events: ["Joseph Marie Dourver, préposé des douanes, domicilié à Quimper en 1847."] },
    { name: "Saint-Martin-des-Champs", lat: 48.577, lng: -3.845, zone: "bretagne", branches: ["dourver"], events: ["Naissance d'Étienne Marie Dourver en 1866.", "Décès de Joseph Marie Dourver le 24 décembre 1866, lieu écrit aussi Morlaix dans les rapports."] },
    { name: "Morlaix", lat: 48.578, lng: -3.828, zone: "bretagne", branches: ["dourver"], events: ["Décès de Joseph Marie Dourver, 24 décembre 1866, selon plusieurs arbres."] },
    { name: "Ploemeur", lat: 47.735, lng: -3.43, zone: "bretagne", branches: ["dourver", "morvan"], events: ["Décès d'Anne Marcelle Marie Dourver, 16 mai 2022.", "Obsèques d'Aude Morvan-Juhué, 13 avril 2013."] },
    { name: "Porspoder", lat: 48.507, lng: -4.766, zone: "bretagne", branches: ["dourver"], events: ["Familles Le Coat, Lalla, Prat et Allançon.", "Décès d'Étienne Naux, entre 1838 et 1858.", "Mariage Le Coat × Lalla en 1898."] },
    { name: "Le Conquet", lat: 48.36, lng: -4.771, zone: "bretagne", branches: ["dourver"], events: ["Naissance d'Henry Laurent Marie Le Coat en 1837.", "Décès de Marie Michelle Félicienne Prat en 1890."] },
    { name: "Plouénan", lat: 48.628, lng: -3.988, zone: "bretagne", branches: ["dourver"], events: ["Lignée Malgorn, de Paul Malgorn vers 1652 à Jean Malgorn né en 1811."] },
    { name: "Landunvez", lat: 48.532, lng: -4.728, zone: "bretagne", branches: ["dourver"], events: ["Décès d'Henri Étienne Marie Dourver en 1987."] },
    { name: "Carantec", lat: 48.668, lng: -3.914, zone: "bretagne", branches: ["dourver"], events: ["Candidat non prouvé pour la naissance de Joseph Marie Dourver, 7 janvier 1819."] },
    { name: "Nancy", lat: 48.692, lng: 6.184, zone: "autres", branches: ["dourver"], events: ["Naissance d'Anne Marcelle Marie Dourver, 5 février 1928.", "La raison de la présence de Marcel à Nancy n'est pas établie."] },
    { name: "Esnon", lat: 47.978, lng: 3.586, zone: "autres", branches: ["dourver"], events: ["Naissance d'Étienne Naux, 19 mars 1774.", "Sidroine Naux, domestique, encore cité après 1774."] },
    { name: "Brienon-sur-Armançon", lat: 47.992, lng: 3.616, zone: "autres", branches: ["dourver"], events: ["Naissance de Sidroine Naux en 1727."] },
    { name: "Chilly", lat: 49.783, lng: 2.783, zone: "autres", branches: ["leduc"], events: ["René Le Duc tué à l'ennemi le 4 septembre 1916.", "Le 136e RI attaque le sud de Chilly ce jour-là, selon l'historique de 1920."] },
    { name: "Maucourt", lat: 49.798, lng: 2.798, zone: "autres", branches: ["leduc"], events: ["Nécropole nationale, tombe n° 1340 de René Le Duc."] },
    { name: "Paris 18e", lat: 48.892, lng: 2.344, zone: "autres", branches: ["juhue"], events: ["Mariage de Marcel Auguste Marie Juhué, 17 février 1927, lu sur la table décennale."] },
    { name: "Casablanca", lat: 33.573, lng: -7.59, zone: "autres", branches: ["morvan"], events: ["Naissance d'Aude Morvan, 4 mai 1954.", "La raison du séjour familial au Maroc n'est pas établie."] },
    { name: "Suresnes", lat: 48.871, lng: 2.229, zone: "autres", branches: ["morvan"], events: ["Décès d'Aude Morvan-Juhué, 9 avril 2013."] },
    { name: "Bobigny", lat: 48.91, lng: 2.44, zone: "autres", branches: ["juhue"], events: ["Décès de Marcel Auguste Marie Juhué, 4 novembre 1974."] },
    { name: "Vertou", lat: 47.169, lng: -1.473, zone: "autres", branches: ["dourver"], events: ["Origine de la lignée Corbineau : Guillaume, né en 1768, et Jean, né en 1804."] },
    { name: "Toulon", lat: 43.124, lng: 5.928, zone: "autres", branches: ["dourver"], events: ["Décès de Jean Corbineau en 1853 et de Gilette Hily en 1838."] },
    { name: "Fougères", lat: 48.352, lng: -1.199, zone: "autres", branches: ["dourver"], events: ["Marcel Victor Dourver mobilisé au 50e RA en septembre 1939."] },
    { name: "Antibes", lat: 43.581, lng: 7.125, zone: "autres", branches: ["leduc"], events: ["Décès d'Arthur Jacques Le Duc, 14 février 1918."] },
    { name: "Toulouse", lat: 43.604, lng: 1.444, zone: "autres", branches: ["dourver"], events: ["Décès de Joseph Victor Arthur Dourver, 23 mai 1951."] },
    { name: "Fontainebleau", lat: 48.402, lng: 2.699, zone: "autres", branches: ["dourver"], events: ["Joseph Victor Arthur Dourver, directeur du parc d'artillerie en 1919 ; mariage en 1921."] }
  ],

  archives: [
    {
      id: "victor",
      title: "Naissance de Victor Marie Dourver",
      meta: "Extrait du registre de Fouesnant, année 1853, n° 96. Dossier Léonore 120428.",
      image: "public/archives/leonore-victor-dourver-naissance.png",
      alt: "Extrait manuscrit de l'acte de naissance de Victor Marie Dourver à Fouesnant en 1853",
      proof: "acte",
      transcript: `DÉPARTEMENT
DU FINISTÈRE

MAIRIE
DE
FOUESNANT

Fouesnant, le [date laissée en blanc] 189

Extrait du Registre des
actes de Naissances de la
commune de Fouesnant,
pour l'année 1853.

N° 96
Victor Marie
Dourver

L'an mil huit cent cinquante trois, le troisième
jour du mois de Mars, à l'heure de midi, Devant
nous, Maire, officier de l'État civil de la com-
mune de Fouesnant, Canton du même nom,
Département du Finistère, est comparu
Joseph Marie Dourver, âgé de trente qua-
tre ans, sous brigadier des Douanes au poste de
Beg Meil en cette commune, lequel nous a
présenté un enfant du sexe masculin, né chez
lui le onze de ce mois à quatre heures du soir
de lui déclarant et de Marie Jeanne Naux,
son épouse, âgée de vingt cinq ans, demeu-
rant avec lui. Lequel enfant il a déclaré
vouloir donner les prénoms de Victor Marie.
Les dites déclaration et présentation faites en
présence de Henri Le Roux, âgé de soixante
quatre ans, préposé des Douanes en retraite
et de François Coquirou, âgé de quarante trois
ans, cordonnier les deux domiciliés en cette
commune

[L'extrait s'interrompt ici ; la suite de la formule n'est pas sur l'image.]`
    },
    {
      id: "louis-desire",
      title: "Naissance de Louis Désiré Marie Dourver",
      meta: "Extrait du registre de Fouesnant, année 1855. Copie conforme du 20 août 1877. Dossier Léonore 120426.",
      image: "public/archives/leonore-louis-dourver-naissance.png",
      alt: "Extrait manuscrit de l'acte de naissance de Louis Désiré Marie Dourver à Fouesnant en 1855",
      proof: "acte",
      transcript: `Extrait du Registre des Naissances de la
Mairie de Fouesnant pour l'année 1855.

Acte de
Naissance
de
Louis Désiré
Marie
Dourver

L'an mil huit cent cinquante cinq, le troisième jour
du mois de Février, à quatre heures du soir, Devant nous
maire officier de l'état civil de la commune de Fouesnant,
canton du même nom département du Finistère est com-
paru le sieur Joseph Marie Dourver âgé de
trente cinq ans sous brigadier des douanes au port
de Beg-Meil en cette commune, lequel nous a pré-
senté un enfant du sexe masculin né chez lui le
premier de ce mois, environ neuf heures du soir, de
lui déclarant, et de dame Marie Jeanne Naux,
son épouse âgée de vingt six ans, demeurant avec lui
et auquel enfant il a déclaré vouloir donner
les prénoms de Louis Désiré Marie. Les dites
déclaration et présentation faites en présence de
Joseph Adolphe Le Maigre âgé de quarante trois
ans marchand, et de Henri Le Roux âgé de
soixante neuf ans, préposé des douanes en retraite,
les deux domiciliés en cette commune, et ont le
père et les témoins signé avec nous, après lecture
signé au Registre Dourver maire, Bourver
Le Maigre [lecture incertaine] le savoir.

Pour Copie Conforme

En Mairie à Fouesnant, le 20 août 1877

Le Maire
Le Corre

[Cachet : MAIRIE DE FOUESNANT]`
    },
    {
      id: "emile-1829",
      title: "Naissance d'Émile Désiré Juhué, 1829",
      meta: "Archives de la Mayenne, Oisseau, cote 4 E 201/29, vue 54/329. La capture montre aussi le bord de la page de gauche.",
      image: "public/archives/naissance-1829-emile-desire-juhue-oisseau.png",
      alt: "Page du registre d'Oisseau de 1829 portant l'acte de naissance d'Émile Désiré Juhué",
      proof: "acte",
      transcript: `Page de droite, acte principal. Plusieurs fins de ligne sont coupées par le bord de la capture.

[Fin de l'acte précédent]
Gallouin [début coupé] âgé de quarante six ans
[signatures de l'acte précédent, lecture partielle]
Michel [nom coupé]    Belard

L'an mil huit cent vingt neuf le vingt septembre
à six heures du soir, par devant nous, [début de ligne coupé]
Belard maire et officier de l'état civil de la
commune d'Oisseau canton de Mayenne département
de la Mayenne.

Est comparu jean Mathurin juhué menuisier
âgé de vingt cinq ans, né en St Cir du Bail[le mot est coupé au bord]
et domicilié au bourg, lequel nous a présenté
un enfant du sexe [mot barré] Masculin,
né d'hier au matin à deux heures en son
domicile de lui déclarant et de françoise
le roux son épouse auquel il a donné les
prénoms d'Emile Désiré, les dites déclarations
et présentations faites en présence de
pierre le roux laboureur âgé de quarante
cinq ans oncle de l'enfant [mots barrés sous cette mention]
et Mathurin Gallouin
maréchal âgé de quarante six ans [mot court, lecture incertaine]
comparants et demeurant en ce bourg, les

[La suite est sur la capture suivante.]`
    },
    {
      id: "emile-1829-suite",
      title: "Naissance d'Émile Désiré Juhué, suite",
      meta: "Même registre, vue 54/329. Fin de l'acte et début de l'acte suivant.",
      image: "public/archives/naissance-1829-emile-desire-juhue-oisseau-suite.png",
      alt: "Suite de l'acte de naissance de 1829 d'Émile Désiré Juhué à Oisseau",
      proof: "acte",
      transcript: `né d'hier au matin à deux heures en son
domicile de lui déclarant et de françoise
le roux son épouse auquel il a donné les
prénoms d'Emile Désiré, les dites déclarations
et présentations faites en présence de
pierre le roux laboureur âgé de quarante
cinq ans oncle de l'enfant et Mathurin Gallouin
maréchal âgé de quarante six ans [lecture incertaine]
comparants et demeurant en ce bourg, les
comparants ont déclaré ne savoir signer
excepté le dit Gallouin qui a signé avec
nous après lecture à eux donnée
du présent acte de Naissance
rayé quatre mots nuls et approuvé [paraphe]
[signature] Belard
[signature du témoin] Gallouin

Acte suivant, pour contexte de page :
L'an mil huit cent vingt neuf le vingt un septembre
à onze heures du matin
par devant nous [prénom] jean Belard maire et officier
de l'état civil de la commune d'Oisseau canton
de Mayenne département de la Mayenne
[la suite de cet acte n'est pas nécessaire au dossier et n'est transcrite ici que jusqu'au bord visible]`
    },
    {
      id: "brest-1918",
      title: "Table alphabétique militaire de Brest, 1918",
      meta: "Cote 1 R 1611, vue 12, extrait Dourver. La barre de la visionneuse masque le bas de l'image.",
      image: "public/archives/table-alpha-1918-brest-dourver.png",
      alt: "Extrait de table alphabétique militaire de Brest mentionnant Dourver Marcel Victor",
      proof: "acte",
      transcript: `Les en-têtes de colonnes ne figurent pas sur cet extrait. Les colonnes sont donc transcrites dans l'ordre visible, sans leur donner un intitulé inventé.

Page de gauche, lignes visibles :
[D]ouamar | Hervé Marie | 1715 | 4
Dourver | André Marie | 3040 | 7
Dourver | Marcel Victor | 3041 | 7
Dourzal | Eugène Jean | 2592 | 6

Le bord gauche coupe la première lettre de la première ligne.

Page de droite, lignes visibles, bord droit coupé :
Duprez | Léonce Théobald [fin du prénom coupée] | 2294 | 8 | [lieu coupé]
Dupuy | Ernest Henri | 2894 | 6 | Eppinger [lecture incertaine, mot coupé]
Dupuy | Ernest Henri | 3261 | 7 | [mention sous le prénom, lecture incertaine] | [lieu coupé]
Durand | Maurice Henri Georges | 2295 | 5 | Ervy,

La ligne utile au dossier est : Dourver, Marcel Victor, 3041, 7.
Le rattachement de ce matricule au registre 1 R 1606 est celui confirmé dans le rapport, à partir de cette table.`
    },
    {
      id: "paris-1927",
      title: "Table décennale de Paris 18e, 1923-1932",
      meta: "Extrait mentionnant le mariage de Marcel Auguste Marie Juhué. Les en-têtes ne sont pas sur l'image.",
      image: "public/archives/table-decennale-1923-1932-paris18-juhue-marcel.png",
      alt: "Extrait de table décennale de Paris 18e avec la ligne Juhué Marcel Auguste Marie",
      proof: "acte",
      transcript: `Colonnes visibles, de gauche à droite : nom, prénoms, jour, mois, année.
Les trois premières lignes ont un nom dont la lecture est moins sûre que celle de la ligne Juhué.

[Jalgueniat, lecture incertaine] | Jeanne Amélie | 9 | Juillet | 1924
[Jalgueniat, lecture incertaine] | André | 26 | Avril | 1930
[Jalguin, lecture incertaine] | Marie Louise Emilie | 4 | Juillet | 1926
Juhé | Alice Marceline | 26 | Octobre | 1929
Juhel | Rosalie Marie Ange | 29 | Novembre | 1924
Juhel | Anatole Marie Edgard | 16 | Mai | 1929
Juhué | Marcel Auguste Marie | 17 | Février | 1927
Juif | Alice Louise Marie | 26 | Juillet | 1924
Julignet | André Madeleine Louise | 5 | Novembre | 1928
Jullac | Antoinette Alice [mention ajoutée, lecture incertaine] | 17 | Janvier | 1929
Juillac | Madeleine Marie Antoinette | 9 | Juillet | 1932

La ligne utile au dossier est : Juhué, Marcel Auguste Marie, 17 février 1927.
Le rapport y reconnaît le mariage de Marcel Auguste Marie Juhué.`
    }
  ]
};
