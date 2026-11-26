/* YNS Étanchéité — scripts du site (aucun cookie, aucun traceur) */
(function () {
  "use strict";

  /* Menu burger */
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".nav__burger");
  if (nav && burger) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      var en = document.documentElement.lang === "en";
      burger.setAttribute("aria-label", open ? (en ? "Close menu" : "Fermer le menu") : (en ? "Open menu" : "Ouvrir le menu"));
    });
    nav.querySelectorAll(".nav__panel a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* Sélecteur de profils « Vous êtes… » */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ptab"));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowDown" || k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (k === "ArrowUp" || k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* Pré-sélection du besoin dans le formulaire */
  function setNeed(val) {
    if (!val) return;
    var r = document.querySelector('.form input[name="besoin"][value="' + val + '"]');
    if (r) r.checked = true;
  }
  document.querySelectorAll("[data-besoin]").forEach(function (el) {
    el.addEventListener("click", function () { setNeed(el.getAttribute("data-besoin")); });
  });
  try {
    var q = new URLSearchParams(location.search).get("besoin");
    if (q) setNeed(q);
  } catch (e) {}

  /* Envoi du formulaire (compatible Netlify Forms) */
  var EN = document.documentElement.lang === "en";
  var form = document.querySelector("form.form");
  if (form) {
    form.addEventListener("submit", function (e) {
      var msg = form.querySelector(".form__msg");
      var tel = form.querySelector('input[name="telephone"]');
      var digits = (tel.value || "").replace(/\D/g, "");
      if (digits.length < (EN ? 8 : 10)) {
        e.preventDefault();
        msg.textContent = EN ? "Please enter a complete phone number." : "Merci d'indiquer un numéro de téléphone complet (10 chiffres).";
        msg.className = "form__msg is-error";
        tel.focus();
        return;
      }
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      var data = new URLSearchParams(new FormData(form)).toString();
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          window.location.href = form.getAttribute("action") || "merci.html";
        })
        .catch(function () {
          btn.disabled = false;
          msg.textContent = EN ? "Your request could not be sent. Please try again or call us directly." : "L'envoi n'a pas abouti. Réessayez dans un instant ou appelez-nous directement.";
          msg.className = "form__msg is-error";
        });
    });
  }

  /* Fenêtre de gestion des cookies */
  var dlg = document.getElementById("cookies-dialog");
  document.querySelectorAll("[data-cookies]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (dlg && dlg.showModal) dlg.showModal();
      else location.href = (document.documentElement.lang === "en" ? "privacy.html" : "confidentialite.html") + "#cookies";
    });
  });

  /* Année du copyright */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
