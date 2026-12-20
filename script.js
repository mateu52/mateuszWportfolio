(function () {
  "use strict";

  var dict = {
    pl: {
      title: "Mateusz Walter – student informatyki, programista C#",
      description: "Portfolio Mateusza Waltera: student informatyki ze specjalizacją programowanie, piszący głównie w C#.",
      skip: "Przejdź do treści",
      nav_label: "Główna nawigacja",
      lang_label: "Język strony",
      nav_about: "O mnie",
      nav_projects: "Projekty",
      nav_contact: "Kontakt",
      hero_role: "Student informatyki i programista C#.",
      hero_lead: "Uczę się budować aplikacje i systemy informatyczne. Na tej stronie zbieram projekty, które zrobiłem.",
      about_h: "O mnie",
      about_p1: "Studiuję informatykę na specjalizacji programowanie. Najlepiej czuję się w C#, w którym piszę większość swoich projektów.",
      projects_h: "Projekty",
      projects_intro: "Pierwsze projekty pojawią się tutaj wkrótce.",
      slot_title: "Projekt w przygotowaniu",
      slot_text: "To miejsce zajmie kolejny projekt.",
      contact_h: "Kontakt",
      contact_p: "Mój kod znajdziesz na GitHubie."
    },
    en: {
      title: "Mateusz Walter – computer science student, C# developer",
      description: "Portfolio of Mateusz Walter: a computer science student specialising in programming, working mainly in C#.",
      skip: "Skip to content",
      nav_label: "Main navigation",
      lang_label: "Site language",
      nav_about: "About",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_role: "Computer science student and C# developer.",
      hero_lead: "I'm learning to build applications and information systems. This page collects the projects I've made.",
      about_h: "About",
      about_p1: "I study computer science, specialising in programming. I'm most at home in C#, which I use for most of my projects.",
      projects_h: "Projects",
      projects_intro: "The first projects will appear here soon.",
      slot_title: "Project in progress",
      slot_text: "Another project will take this spot.",
      contact_h: "Contact",
      contact_p: "You can find my code on GitHub."
    }
  };

  var root = document.documentElement;

  function readSaved() {
    try {
      var saved = window.localStorage.getItem("lang");
      return saved === "en" || saved === "pl" ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      window.localStorage.setItem("lang", lang);
    } catch (e) {
      /* zapis jest tylko wygodą, strona działa bez niego */
    }
  }

  function apply(lang) {
    var t = dict[lang];
    root.lang = lang;
    document.title = t.title;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var pair = el.getAttribute("data-i18n-attr").split(":");
      if (pair.length === 2 && t[pair[1]] !== undefined) el.setAttribute(pair[0], t[pair[1]]);
    });

    document.querySelectorAll(".lang button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function init() {
    var current = readSaved() || "pl";
    if (current !== "pl") apply(current);

    document.querySelectorAll(".lang button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        save(lang);
        apply(lang);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
