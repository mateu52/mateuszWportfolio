# Mateusz Walter – portfolio

Statyczna strona w HTML, CSS i JavaScripcie, bez żadnych narzędzi do budowania. Wersja polska i angielska, przełącznik PL/EN w prawym górnym rogu.

## Pliki

- `index.html` – treść strony (domyślnie po polsku)
- `style.css` – wygląd
- `script.js` – tłumaczenia PL/EN i przełącznik języka
- `fonts/` – fonty hostowane lokalnie (licencja SIL OFL)

## Włączenie GitHub Pages

1. Na GitHubie wejdź w **Settings → Pages**.
2. W **Build and deployment** wybierz **Deploy from a branch**, gałąź `main` i katalog `/ (root)`.
3. Po minucie strona działa pod adresem `https://mateu52.github.io/mateuszWportfolio/`.

## Jak dodać projekt

W `index.html` zamień jeden pusty slot:

```html
<li class="bay bay--empty">
  <div class="pallet">…</div>
</li>
```

na gotowy projekt:

```html
<li class="bay">
  <article class="project">
    <h3>Nazwa projektu</h3>
    <p>Jedno–dwa zdania: co robi i w czym jest napisany.</p>
    <a href="https://github.com/mateu52/nazwa-repo" rel="noopener">Kod na GitHubie</a>
  </article>
</li>
```

Jeśli projektów jest więcej niż trzy, dopisz kolejne `<li class="bay">`. Kolejne półki ułożą się pod sobą.

Opis projektu po angielsku dodaj w `script.js`: nadaj elementom atrybuty `data-i18n="klucz"` i dopisz klucz w obu językach w obiekcie `dict`.

## Fonty

Bricolage Grotesque i Source Serif 4, oba na licencji SIL Open Font License. Pliki licencji leżą obok fontów.
