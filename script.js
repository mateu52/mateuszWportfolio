(function () {
  "use strict";

  var dict = {
    pl: {
      title: "Mateusz Walter – początkujący full-stack developer",
      description: "Portfolio Mateusza Waltera: student informatyki i początkujący full-stack developer (ASP.NET Core, React, SQL).",
      skip: "Przejdź do treści",
      nav_label: "Główna nawigacja",
      lang_label: "Język strony",
      nav_about: "O mnie",
      nav_projects: "Projekty",
      nav_contact: "Kontakt",
      hero_role: "Student informatyki i początkujący full-stack developer.",
      hero_lead: "ASP.NET Core, React i SQL. Szukam stażu, na którym rozwinę się w kierunku backendu lub systemów klasy WMS/ERP.",
      about_h: "O mnie",
      about_p1: "Tworzę aplikacje webowe oparte o REST API, JWT, Entity Framework Core i PostgreSQL. Mam doświadczenie w budowaniu pełnych projektów: od backendu, przez frontend, po wdrożenie.",
      about_p2: "Studia łączę z pracą zawodową, dlatego zajęcia na uczelni mam w weekendy.",
      fact_study_k: "Studia",
      fact_study_v: "Informatyka, specjalizacja programowanie. WSB Merito, studia zaoczne, 5. semestr.",
      fact_work_k: "Praca",
      fact_work_v: "Dział realizacji wysyłek w sklepie internetowym: skanowanie, pakowanie, kompletacja zamówień.",
      tech_h: "Technologie",
      tech_db_k: "Bazy danych",
      tech_tools_k: "Narzędzia",
      tech_methods_k: "Metodyki",
      projects_h: "Projekty",
      projects_intro: "Wybrane projekty. Kod pozostałych znajdziesz na GitHubie.",
      g_t: "GoldenSpot",
      g_d: "Aplikacja na Androida, w testach w Google Play",
      g_x: "Aplikacja do dzielenia się miejscami na zdjęcia, z pogodą i godzinami złotej godziny dla każdego miejsca. Backend w ASP.NET Core z JWT i PostgreSQL, aplikacja mobilna w React Native. Rozwijana z wykorzystaniem AI (Claude Code).",
      shots_h: "GoldenSpot w telefonie",
      s1_alt: "Ekran listy miejsc z kartą jeziora Wigry",
      s1_c: "Lista miejsc ze zdjęciem, opisem i tagami",
      s2_alt: "Ekran szczegółów miejsca z dużym zdjęciem",
      s2_c: "Szczegóły miejsca: nawigacja, udostępnianie, polubienia",
      s3_alt: "Mapa Polski z żółtymi pinezkami miejsc",
      s3_c: "Mapa miejsc z filtrowaniem",
      s4_alt: "Planer światła z linią wschodu i zachodu słońca na mapie Torunia",
      s4_c: "Planer światła: kierunek wschodu i zachodu słońca",
      l_code: "Kod",
      l_back: "Backend",
      l_front: "Frontend",
      l_age: "Demo: Age Calculator",
      l_news: "Demo: Newsletter",
      l_code_age: "Kod: Age Calculator",
      l_code_news: "Kod: Newsletter",
      p1_t: "Mini WMS project",
      p1_d: "paź 2025 – lut 2026",
      p1_x: "System do zarządzania magazynem: backend z CRUD, autoryzacją JWT i logiką magazynową, aplikacja w React i zaprojektowana przeze mnie baza PostgreSQL.",
      p2_t: "Analiza sentymentu komentarza",
      p2_x: "Mały projekt z ML.NET: model sprawdzający, czy opinia o restauracji jest pozytywna, czy negatywna, wytrenowany na zbiorze komentarzy Yelp. Całość w szablonie ASP.NET Core i React.",
      p3_t: "Projekty frontendowe",
      p3_x: "Age Calculator, Newsletter, Expenses chart component i formularz w Next.js.",
      contact_h: "Kontakt",
      contact_p: "Znajdziesz mnie na LinkedInie, a mój kod na GitHubie."
    },
    en: {
      title: "Mateusz Walter – junior full-stack developer",
      description: "Portfolio of Mateusz Walter: a computer science student and junior full-stack developer (ASP.NET Core, React, SQL).",
      skip: "Skip to content",
      nav_label: "Main navigation",
      lang_label: "Site language",
      nav_about: "About",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_role: "Computer science student and junior full-stack developer.",
      hero_lead: "ASP.NET Core, React and SQL. I'm looking for an internship where I can grow towards backend or WMS/ERP systems.",
      about_h: "About",
      about_p1: "I build web applications based on REST APIs, JWT, Entity Framework Core and PostgreSQL. I have experience delivering complete projects, from the backend through the frontend to deployment.",
      about_p2: "I combine my studies with a job, so my university classes are on weekends.",
      fact_study_k: "Studies",
      fact_study_v: "Computer science, specialising in programming. WSB Merito, part-time (weekend) programme, 5th semester.",
      fact_work_k: "Work",
      fact_work_v: "Order fulfilment in an online store: scanning, packing and picking orders.",
      tech_h: "Technologies",
      tech_db_k: "Databases",
      tech_tools_k: "Tools",
      tech_methods_k: "Methods",
      projects_h: "Projects",
      projects_intro: "Selected projects. The rest of my code is on GitHub.",
      g_t: "GoldenSpot",
      g_d: "Android app, in testing on Google Play",
      g_x: "An app for sharing photo spots, with weather and golden-hour times for every place. The backend is built in ASP.NET Core with JWT and PostgreSQL, the mobile app in React Native. Developed with the help of AI (Claude Code).",
      shots_h: "GoldenSpot on a phone",
      s1_alt: "Spot list screen with a card for Lake Wigry",
      s1_c: "Spot list with a photo, description and tags",
      s2_alt: "Spot details screen with a large photo",
      s2_c: "Spot details: navigation, sharing, likes",
      s3_alt: "Map of Poland with yellow spot pins",
      s3_c: "Spot map with filters",
      s4_alt: "Light planner with sunrise and sunset lines on a map of Toruń",
      s4_c: "Light planner: direction of sunrise and sunset",
      l_code: "Code",
      l_back: "Backend",
      l_front: "Frontend",
      l_age: "Demo: Age Calculator",
      l_news: "Demo: Newsletter",
      l_code_age: "Code: Age Calculator",
      l_code_news: "Code: Newsletter",
      p1_t: "Mini WMS project",
      p1_d: "Oct 2025 – Feb 2026",
      p1_x: "A warehouse management system: a backend with CRUD, JWT authorisation and warehouse logic, a React app and a PostgreSQL database that I designed.",
      p2_t: "Comment sentiment analysis",
      p2_x: "A small ML.NET project: a model that tells whether a restaurant review is positive or negative, trained on a Yelp comments dataset. Built on an ASP.NET Core and React template.",
      p3_t: "Frontend projects",
      p3_x: "Age Calculator, Newsletter, Expenses chart component and a form in Next.js.",
      contact_h: "Contact",
      contact_p: "You can find me on LinkedIn, and my code on GitHub."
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
