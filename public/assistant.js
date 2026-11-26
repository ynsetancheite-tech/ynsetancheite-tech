/* YNS Étanchéité — Assistant du site
   1) Essaie l'assistant IA (fonction serveur /api/assistant, Claude d'Anthropic)
   2) Sinon, répond à partir de la base de connaissances locale ci-dessous.
   Aucun cookie, aucun stockage : la conversation disparaît à la fermeture de la page. */
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  var BASE = EN ? "../" : "";
  var C = window.YNS_CONTACT || {};
  function T(fr, en) { return EN ? en : fr; }
  function link(href, label) { return '<a href="' + BASE + href + '">' + label + "</a>"; }

  /* ---------- Base de connaissances (mode secours) ---------- */
  var KB = [
    { k: ["devis", "prix", "tarif", "cout", "coût", "combien", "quote", "price", "cost", "budget"],
      a: T("Le devis est gratuit et sans engagement. Chaque chantier est chiffré après une visite technique, car le prix dépend de la surface, du support, de l'accès et de l'état existant. " + link("index.html#contact", "Demander un devis") + " ou appelez le " + C.phone + ".",
           "Quotes are free and with no obligation. Each project is priced after a site survey, as the cost depends on area, substrate, access and existing condition. " + link("en/index.html#contact", "Request a quote") + " or call " + C.phoneIntl + ".") },
    { k: ["urgence", "urgent", "fuite", "infiltration", "goutte", "degat", "dégât", "inond", "leak", "emergency", "water ingress", "dripping"],
      a: T("Pour une infiltration active, appelez directement le " + C.phone + " : nous intervenons sous 24 à 48 h pour localiser l'origine et mettre hors d'eau. En savoir plus : " + link("recherche-de-fuite.html", "recherche de fuite") + ".",
           "For an active leak, call us directly on " + C.phoneIntl + ": we respond within 24 to 48 hours to locate the source and make the area watertight. More: " + link("en/leak-detection.html", "leak detection") + ".") },
    { k: ["data center", "datacenter", "data-center", "salle serveur", "informatique", "server"],
      a: T("Nous intervenons sur data centers en exploitation : planification avec vos équipes, plan de prévention, permis de feu ou procédés sans flamme, travaux de nuit ou week-end. " + link("clients.html#datacenters", "Voir notre offre data centers") + ".",
           "We work on live data centers: planning with your teams, prevention plan, hot-work permit or flame-free systems, night and weekend work. " + link("en/clients.html#datacenters", "See our data center offer") + ".") },
    { k: ["hopital", "hôpital", "clinique", "hospital", "clinic", "sante", "santé"],
      a: T("En établissement de santé, le chantier est préparé avec les services techniques et l'hygiène : phasage, maîtrise du bruit, des poussières et des odeurs, procédés sans flamme près des zones sensibles. " + link("clients.html#hopitaux", "En savoir plus") + ".",
           "In healthcare facilities, works are prepared with technical and infection-control teams: phasing, control of noise, dust and odours, flame-free systems near sensitive areas. " + link("en/clients.html#hopitaux", "Learn more") + ".") },
    { k: ["centre commercial", "magasin", "galerie", "retail", "commerce", "shopping", "mall", "store"],
      a: T("Pour les centres commerciaux, nous intervenons hors horaires d'ouverture, sur un ou plusieurs bâtiments, avec diagnostic et priorisation des travaux. " + link("clients.html#commerces", "En savoir plus") + ".",
           "For shopping centres, we work outside opening hours, on one or several buildings, with condition surveys and works prioritisation. " + link("en/clients.html#commerces", "Learn more") + ".") },
    { k: ["promoteur", "neuf", "programme", "dce", "appel d'offre", "developer", "new build", "tender"],
      a: T("Pour les promoteurs, nous réalisons le lot étanchéité des opérations neuves : réponse sur DCE, respect du planning, autocontrôles, DOE et levée des réserves. " + link("clients.html#promoteurs", "En savoir plus") + ".",
           "For developers, we deliver the waterproofing package of new-build projects: tender response, schedule compliance, self-inspection, as-built file and snagging. " + link("en/clients.html#promoteurs", "Learn more") + ".") },
    { k: ["mairie", "collectivit", "marché public", "ecole", "école", "gymnase", "public", "authority", "school"],
      a: T("Nous répondons aux marchés publics et intervenons dans les bâtiments recevant du public (écoles, gymnases, mairies), notamment pendant les congés scolaires. " + link("clients.html#collectivites", "En savoir plus") + ".",
           "We respond to public tenders and work in public buildings (schools, sports halls, town halls), including during school holidays. " + link("en/clients.html#collectivites", "Learn more") + ".") },
    { k: ["industri", "entrepot", "entrepôt", "usine", "logistique", "bac acier", "warehouse", "factory", "steel deck"],
      a: T("Nous traitons les grandes toitures industrielles, notamment en bac acier (NF DTU 43.3), sans arrêter la production. " + link("clients.html#industriels", "En savoir plus") + ".",
           "We handle large industrial roofs, including steel deck (NF DTU 43.3), without stopping production. " + link("en/clients.html#industriels", "Learn more") + ".") },
    { k: ["syndic", "copropri", "immeuble", "property manager"],
      a: T("Pour les syndics : diagnostic des parties communes avec photos, devis détaillés par poste et coordination avec les occupants. " + link("clients.html#syndics", "En savoir plus") + ".",
           "For property managers: condition survey of common areas with photos, itemised quotes and coordination with occupants. " + link("en/clients.html#syndics", "Learn more") + ".") },
    { k: ["particulier", "maison", "balcon", "terrasse", "toit plat", "garage", "homeowner", "house", "balcony"],
      a: T("Nous intervenons aussi chez les particuliers : toit plat, terrasse, balcon, sous-sol. " + link("particuliers.html", "Voir l'offre particuliers") + ".",
           "We also work for homeowners: flat roofs, terraces, balconies and basements. " + link("index.html#contact", "Contact us") + ".") },
    { k: ["zone", "ville", "departement", "département", "region", "région", "france", "ou intervenez", "où", "where", "area", "city"],
      a: T("Nous intervenons dans toute la France depuis notre siège de Presles (95), avec une organisation logistique adaptée aux chantiers éloignés et multi-sites.",
           "We work throughout France from our head office in Presles, north of Paris, with logistics adapted to remote and multi-site projects.") },
    { k: ["delai", "délai", "rapide", "quand", "how fast", "how long", "response time"],
      a: T("Nous rappelons sous 24 h ouvrées et intervenons sous 24 à 48 h en cas d'infiltration active. Le planning des travaux est précisé dans chaque offre.",
           "We call back within 24 business hours and respond within 24 to 48 hours for active leaks. The works schedule is set out in each proposal.") },
    { k: ["garantie", "decennale", "décennale", "assurance", "warranty", "insurance", "guarantee"],
      a: T("Nos ouvrages sont couverts par la garantie décennale ; l'attestation figure sur chaque devis. " + link("normes-dtu.html", "Garanties et normes") + ".",
           "Our works are covered by French 10-year decennial insurance; the certificate is attached to every proposal. " + link("en/standards.html", "Warranties and standards") + ".") },
    { k: ["dtu", "norme", "avis technique", "standard", "regle", "règle"],
      a: T("Nous appliquons les DTU de la série 43 (toitures), le NF DTU 14.1 (cuvelage) et le NF DTU 42.1 (façades), ainsi que les avis techniques des fabricants. " + link("normes-dtu.html", "Voir Normes & DTU") + ".",
           "We apply the 43-series DTUs (roofs), NF DTU 14.1 (tanking) and NF DTU 42.1 (façades), plus manufacturers' technical approvals. " + link("en/standards.html", "See standards") + ".") },
    { k: ["flamme", "chalumeau", "feu", "liquide", "resine", "résine", "sel", "flame", "torch", "liquid"],
      a: T("Lorsque la flamme est interdite, nous utilisons des systèmes posés à froid, notamment l'étanchéité liquide (SEL) sous avis technique. " + link("etancheite-liquide.html", "Étanchéité liquide") + ".",
           "Where open flame is prohibited, we use cold-applied systems, including liquid-applied waterproofing under technical approval. " + link("en/waterproofing.html", "Waterproofing") + ".") },
    { k: ["methode", "méthode", "fluoresc", "fumig", "camera", "caméra", "thermique", "thermograph", "smoke", "dye", "thermal"],
      a: T("Nous localisons les fuites sans casse : fluorescéine, fumigène, caméra thermique et mesure d'humidité, avec un rapport illustré. " + link("recherche-de-fuite.html", "Nos méthodes") + ".",
           "We locate leaks without damage: fluorescein dye, smoke testing, thermal imaging and moisture readings, with an illustrated report. " + link("en/leak-detection.html", "Our methods") + ".") },
    { k: ["facade", "façade", "fissure", "sous-sol", "cave", "mur enterre", "humid", "basement", "crack", "damp"],
      a: T("Nous imperméabilisons façades, sous-sols et murs enterrés : revêtements I1 à I4, cuvelage, injection, traitement des fissures. " + link("impermeabilisation.html", "Imperméabilisation") + ".",
           "We waterproof façades, basements and retaining walls: I1–I4 coatings, tanking, injection and crack repair. " + link("en/facade-basement-waterproofing.html", "Façade & basement") + ".") },
    { k: ["equipe", "équipe", "bureau d'etude", "bureau d'étude", "conducteur", "organisation", "team", "design office"],
      a: T("Toutes nos compétences sont internes : bureau d'études, coordonnateur sécurité, conducteurs de travaux, chefs de chantier, commis de chantier, logistique et comptabilité. " + link("la-societe.html", "La société") + ".",
           "All our skills are in-house: design office, safety coordinator, project managers, site supervisors, site inspector, logistics and accounts. " + link("en/company.html", "Company") + ".") },
    { k: ["soprema", "siplast", "bmi", "ffb", "sfic", "lrm", "partenaire", "partner", "fournisseur"],
      a: T("Nous sommes membres de la FFB et de la SFIC, mettons en œuvre les systèmes Soprema et Siplast (BMI Group) et travaillons avec LRM – La Maison de l'Étancheur.",
           "We are members of the FFB and SFIC, install Soprema and Siplast (BMI Group) systems and work with LRM – La Maison de l'Étancheur.") },
    { k: ["telephone", "téléphone", "appeler", "contact", "mail", "joindre", "phone", "call", "email", "horaire", "hours"],
      a: T("Téléphone : " + C.phone + " · E-mail : " + C.email + ". Nous répondons du lundi au vendredi. Vous pouvez aussi " + link("index.html#contact", "laisser vos coordonnées") + " pour être rappelé.",
           "Phone: " + C.phoneIntl + " · E-mail: " + C.email + ". We are available Monday to Friday. You can also " + link("en/index.html#contact", "leave your details") + " for a call-back.") },
    { k: ["anglais", "english", "langue", "language"],
      a: T("Oui, nous traitons les demandes en anglais. " + link("en/index.html", "English version") + ".",
           "Yes, requests in English are handled in English.") },
  ];
  var FALLBACK = T("Je n'ai pas de réponse précise à cette question. Le plus simple est d'en parler à notre équipe : " + link("index.html#contact", "laissez vos coordonnées") + " ou appelez le " + C.phone + ".",
                   "I don't have a precise answer to that. The best is to speak to our team: " + link("en/index.html#contact", "leave your details") + " or call " + C.phoneIntl + ".");

  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  /* Recherche dans le texte des pages du site (assistant-index.json) */
  var INDEX = null;
  try {
    fetch(BASE + "assistant-index.json").then(function (r) { return r.ok ? r.json() : []; })
      .then(function (d) { INDEX = (d || []).filter(function (c) { return c.l === (EN ? "en" : "fr"); }); }).catch(function () { INDEX = []; });
  } catch (e) { INDEX = []; }
  var STOP = /^(les?|la|des?|du|un|une|et|ou|en|au|aux|pour|par|sur|dans|avec|est|sont|vous|nous|votre|vos|quel|quelle|quels|quelles|comment|que|qui|quoi|the|a|an|of|to|in|on|for|and|or|is|are|do|does|you|your|what|how|can|with)$/;
  function words(s) { return norm(s).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return (w.length > 2 || /\d/.test(w)) && !STOP.test(w); }); }
  function searchSite(q) {
    if (!INDEX || !INDEX.length) return null;
    var qw = words(q); if (!qw.length) return null;
    var best = null, bs = 0;
    INDEX.forEach(function (c) {
      var tx = " " + norm(c.x + " " + c.t) + " ", sc = 0;
      qw.forEach(function (w) { if (tx.indexOf(w) !== -1) sc += w.length > 5 ? 2 : 1; });
      if (sc > bs) { bs = sc; best = c; }
    });
    if (!best || bs < Math.min(3, qw.length + 1)) return null;
    searchSite.score = bs;
    // meilleure phrase du passage + la suivante
    var sents = best.x.split(/(?<=[.?!])\s+/), bi = 0, bsc = -1;
    sents.forEach(function (st, i) {
      var t2 = norm(st), sc = 0;
      qw.forEach(function (w) { if (t2.indexOf(w) !== -1) sc++; });
      if (sc > bsc) { bsc = sc; bi = i; }
    });
    var pick = sents[bi];
    if (/\?$/.test(pick) && sents[bi + 1]) pick = sents[bi + 1] + (sents[bi + 2] ? " " + sents[bi + 2] : "");
    else if (sents[bi + 1] && pick.length < 160) pick += " " + sents[bi + 1];
    var txt = pick.length > 360 ? pick.slice(0, 360).replace(/\s+\S*$/, "") + "…" : pick;
    return esc(txt) + "<br>" + T("Source : ", "Source: ") + link(best.u, esc(best.t));
  }

  function localAnswer(q) {
    var n = norm(q), best = null, score = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.k.forEach(function (k) { if (n.indexOf(norm(k)) !== -1) sc += k.length > 5 ? 2 : 1; });
      if (sc > score) { score = sc; best = e; }
    });
    searchSite.score = 0;
    var site = searchSite(q);
    if (site && (!best || searchSite.score >= score * 3)) return site;
    if (best) return best.a;
    return FALLBACK;
  }

  /* ---------- Interface ---------- */
  var SUGG = EN ? ["I have an active leak", "Do you work on data centers?", "Which areas do you cover?", "How do I get a quote?"]
                : ["J'ai une fuite urgente", "Intervenez-vous sur data center ?", "Dans quelles régions intervenez-vous ?", "Comment obtenir un devis ?"];
  var root = document.createElement("div");
  root.className = "ai";
  root.innerHTML =
    '<button class="ai__fab" type="button" aria-expanded="false" aria-controls="ai-panel">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>' +
    "<span>" + T("Une question ?", "Any questions?") + "</span></button>" +
    '<section class="ai__panel" id="ai-panel" role="dialog" aria-label="' + T("Assistant YNS Étanchéité", "YNS Étanchéité assistant") + '" hidden>' +
    '<header class="ai__head"><div><b>' + T("Assistant YNS", "YNS assistant") + '</b><small>' + T("Assistant automatique (IA)", "Automated assistant (AI)") + '</small></div>' +
    '<button type="button" class="ai__close" aria-label="' + T("Fermer", "Close") + '">×</button></header>' +
    '<div class="ai__log" aria-live="polite"></div>' +
    '<div class="ai__sugg"></div>' +
    '<form class="ai__form"><label class="sr-only" for="ai-in">' + T("Votre question", "Your question") + '</label>' +
    '<input id="ai-in" type="text" maxlength="600" autocomplete="off" placeholder="' + T("Posez votre question…", "Ask your question…") + '">' +
    '<button type="submit" aria-label="' + T("Envoyer", "Send") + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '<p class="ai__note">' + T("Réponses générées automatiquement, à titre indicatif. Ne saisissez pas de données personnelles. Seul un devis signé engage YNS Étanchéité. ", "Automatically generated answers, for guidance only. Do not enter personal data. Only a signed quote binds YNS Étanchéité. ") +
    '<a href="' + BASE + (EN ? "en/privacy.html#assistant" : "confidentialite.html#assistant") + '">' + T("En savoir plus", "Learn more") + "</a></p>" +
    "</section>";
  document.body.appendChild(root);

  var fab = root.querySelector(".ai__fab"), panel = root.querySelector(".ai__panel"), log = root.querySelector(".ai__log"),
      form = root.querySelector(".ai__form"), input = root.querySelector("#ai-in"), sugg = root.querySelector(".ai__sugg");
  var history = [], busy = false, aiAvailable = true;

  function add(role, html) {
    var d = document.createElement("div");
    d.className = "ai__msg ai__msg--" + role;
    if (role === "user") d.textContent = html; else d.innerHTML = html;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(text) {
    // texte de l'IA : échappé, puis liens internes [texte](page.html) et retours à la ligne
    var h = esc(text).replace(/\[([^\]]+)\]\(((?:en\/)?[a-z0-9\-]+\.html(?:#[a-z0-9\-]+)?)\)/gi, function (m, t, u) { return '<a href="' + BASE + u + '">' + t + "</a>"; });
    return h.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  }

  function open() {
    panel.hidden = false; fab.setAttribute("aria-expanded", "true"); root.classList.add("is-open");
    if (!log.children.length) {
      add("bot", T("Bonjour ! Je suis l'assistant de YNS Étanchéité. Posez-moi vos questions sur nos métiers, nos délais ou nos zones d'intervention.",
                   "Hello! I'm the YNS Étanchéité assistant. Ask me about our services, response times or coverage."));
      SUGG.forEach(function (s) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = s;
        b.addEventListener("click", function () { ask(s); });
        sugg.appendChild(b);
      });
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); root.classList.remove("is-open"); fab.focus(); }
  fab.addEventListener("click", function () { panel.hidden ? open() : close(); });
  root.querySelector(".ai__close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });

  function ask(q) {
    q = (q || "").trim();
    if (!q || busy) return;
    sugg.innerHTML = "";
    add("user", q);
    input.value = "";
    busy = true;
    var wait = add("bot", '<span class="ai__dots"><i></i><i></i><i></i></span>');
    history.push({ role: "user", content: q });
    var done = function (html, text) {
      wait.innerHTML = html;
      history.push({ role: "assistant", content: text });
      if (history.length > 12) history = history.slice(-12);
      busy = false; log.scrollTop = log.scrollHeight;
    };
    if (!aiAvailable) { var a = localAnswer(q); return setTimeout(function () { done(a, a.replace(/<[^>]+>/g, "")); }, 350); }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
    fetch("/api/assistant", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: EN ? "en" : "fr", messages: history.slice(-12) }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { clearTimeout(timer); if (!d || !d.reply) throw new Error("empty"); done(fmt(d.reply), d.reply); })
      .catch(function () { clearTimeout(timer); aiAvailable = false; var a = localAnswer(q); done(a, a.replace(/<[^>]+>/g, "")); });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
})();
