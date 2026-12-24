# Mateusz Walter – portfolio

Statyczna strona w HTML, CSS i JavaScripcie, bez żadnych narzędzi do budowania. Wersja polska i angielska, przełącznik PL/EN w prawym górnym rogu.

## Pliki

- `index.html` – treść strony (domyślnie po polsku)
- `style.css` – wygląd
- `script.js` – tłumaczenia PL/EN i przełącznik języka
- `fonts/` – fonty hostowane lokalnie (licencja SIL OFL)

## Co jest w środku

- Ciemny motyw włącza się sam według ustawień systemu.
- `og.png` to obrazek podglądu linku w komunikatorach i mediach społecznościowych. Adres strony w `index.html` (tagi `canonical`, `og:url`, `og:image` i dane `ld+json`) trzeba zmienić, jeśli kiedyś podepniesz własną domenę.
- Szerokość liter imienia w hero zmienia się z ruchem myszy. Przy ustawieniu ograniczonego ruchu w systemie efekt jest wyłączony.

## Co aktualizować

Numer semestru i informacje o pracy są w `index.html` (sekcja „O mnie”) i w `script.js` (klucze `fact_study_v` oraz `fact_work_v`). Zmieniaj je w obu miejscach.

## Włączenie GitHub Pages

1. Na GitHubie wejdź w **Settings → Pages**.
2. W **Build and deployment** wybierz **Deploy from a branch**, gałąź `main` i katalog `/ (root)`.
3. Po minucie strona działa pod adresem `https://mateu52.github.io/mateuszWportfolio/`.

## Jak dodać projekt

W `index.html`, wewnątrz listy `<ul class="rack">`, dopisz kolejny element:

```html
<li class="bay">
  <article class="project">
    <h3>Nazwa projektu</h3>
    <p class="project__meta">paź 2025 – lut 2026</p>
    <p>Jedno–dwa zdania: co robi i w czym jest napisany.</p>
    <p class="project__tech">C#, .NET, PostgreSQL</p>
    <a href="https://github.com/mateu52/nazwa-repo" rel="noopener">Kod na GitHubie</a>
  </article>
</li>
```

Kolejne półki układają się pod sobą na telefonie i obok siebie na komputerze (po trzy w rzędzie).

Angielską wersję opisu dodaj w `script.js`: nadaj elementom atrybuty `data-i18n="klucz"` i dopisz klucz w obu językach w obiekcie `dict`.

## Fonty

Bricolage Grotesque i Source Serif 4, oba na licencji SIL Open Font License. Pliki licencji leżą obok fontów.
