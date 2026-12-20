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
      about_p1: "Programuję głównie w C#. Studia łączę z pracą zawodową, dlatego zajęcia na uczelni mam w weekendy.",
      fact_study_k: "Studia",
      fact_study_v: "Informatyka, specjalizacja programowanie. WSB Merito, studia zaoczne, 5. semestr.",
      fact_work_k: "Praca",
      fact_work_v: "Magazyn sklepu internetowego.",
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
      about_p1: "I program mainly in C#. I combine my studies with a job, so my university classes are on weekends.",
      fact_study_k: "Studies",
      fact_study_v: "Computer science, specialising in programming. WSB Merito, part-time (weekend) programme, 5th semester.",
      fact_work_k: "Work",
      fact_work_v: "Warehouse of an online store.",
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

  /* Szerokość liter imienia zmienia się z pozycją myszy. Pomijamy dotyk i ustawienie ograniczonego ruchu. */
  function widthPlay() {
    var hero = document.querySelector(".hero");
    var name = document.querySelector(".hero__name");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !name || reduce) return;

    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var box = hero.getBoundingClientRect();
      var x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
      name.style.fontStretch = (75 + x * 25).toFixed(1) + "%";
    });
    hero.addEventListener("pointerleave", function () {
      name.style.fontStretch = "";
    });
  }

  function init() {
    widthPlay();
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
