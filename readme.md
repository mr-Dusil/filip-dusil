# Filip Dusil — osobní web

Jednostránkový osobní web a online CV. Statická stránka bez build kroku —
stačí otevřít `index.html`.

## Struktura

| Soubor | Obsah |
|---|---|
| `index.html` | kostra stránky |
| `styles.css` | styly včetně světlého a tmavého režimu |
| `script.js` | interakce, přepínání jazyka, vykreslování obsahu |
| `data.js` | **veškerý obsah** — texty, projekty, zkušenosti, kontakty |
| `images/` | obrázky projektů |

## Úpravy obsahu

Texty se needitují v HTML, ale v `data.js`. Web je dvojjazyčný (CZ/EN),
každý text má proto obě varianty.

Obrázek projektu se přidá nahráním souboru do `images/` pojmenovaného podle
projektu — např. projekt „Next Level Gems" hledá `images/next-level-gems.jpg`.
Doporučený rozměr je 1200 × 675 px, do 300 KB. Kde obrázek chybí, zobrazí se
iniciály projektu.

## Nasazení

GitHub Pages, workflow v `.github/workflows/static.yml`. Nasazuje se
automaticky po každém pushi do větve `main`.
