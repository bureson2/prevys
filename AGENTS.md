# AGENTS.md — závazná pravidla pro AI nástroje

Tento soubor je hlavní zdroj instrukcí pro všechny AI agenty pracující v repozitáři Prevyš. Platí pro celý repozitář, pokud hlubší adresář neobsahuje vlastní `AGENTS.md` s přesnějšími pravidly.

## 1. Priorita instrukcí

Při práci dodržuj v tomto pořadí:

1. systémové a bezpečnostní instrukce nástroje;
2. aktuální požadavek uživatele;
3. tento `AGENTS.md`;
4. projektové konvence popsané v `README.md`;
5. existující vzory v kódu.

Pokud je požadavek nejasný, nejprve prozkoumej lokální kontext. Ptej se pouze tehdy, pokud by rozumný předpoklad mohl zásadně změnit výsledek, data nebo architekturu.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## 2. Kontext projektu

- Produkt: český prezentační web vyšívací společnosti Prevyš.
- Hlavní publikum: firmy, značky a jednotlivci hledající zakázkové strojové vyšívání.
- Jazyk uživatelského rozhraní a obsahu: čeština.
- Typ aplikace: primárně statický marketingový web bez přihlášení.
- Hlavní cíle: prezentace realizací, služeb, příběhu společnosti a kontaktu.
- Vizuální směr: minimalistický, světlý krémový základ, moderní černý kontrast, velkorysé mezery a silná fotografie.
- Kvalitativní priority: SEO, výkon, přístupnost, responzivita a dlouhodobá čitelnost kódu.

## 3. Aktuální stack a omezení

- Next.js 16, App Router, adresář `src/app`.
- React 19.
- TypeScript v režimu `strict`.
- CSS Modules a globální CSS; nepoužívej styled-components.
- pnpm je jediný správce balíčků.
- ESLint s pravidly Next.js Core Web Vitals a TypeScript.
- Bez databáze, autentizace, globálního state manageru a CMS, dokud jejich potřebu nepotvrdí zadání.
- Bez Tailwindu, pokud uživatel výslovně nerozhodne jinak.

Nevytvářej `package-lock.json` ani `yarn.lock`. Neupravuj závislosti bez věcného důvodu.

## 4. Povinný postup před změnou

1. Přečti aktuální požadavek a urč jeho skutečný rozsah.
2. Zkontroluj `git status` a zachovej nesouvisející změny uživatele.
3. Najdi relevantní soubory pomocí `rg` nebo `rg --files`.
4. Před změnou kódu vždy přečti relevantní dokumentaci této instalované verze Next.js v `node_modules/next/dist/docs/`.
5. Prohlédni existující implementaci a používané konvence.
6. Proveď nejmenší soudržnou změnu, která požadavek kompletně řeší.
7. Spusť kontroly přiměřené riziku změny.
8. Shrň výsledek, důležitá rozhodnutí a případná omezení.

Nepředpokládej API Next.js z paměti. Zvláštní pozornost věnuj route props, metadatům, cachování, obrázkům, fontům a statickému generování.

## 5. Zdroj pravdy podle oblasti

| Oblast | Primární místo |
| --- | --- |
| Globální metadata, jazyk HTML | `src/app/layout.tsx` |
| Složení domovské stránky | `src/app/page.tsx` |
| Globální tokeny a reset | `src/app/globals.css` |
| Lokální styly stránky | `src/app/page.module.css` |
| Hlavička a patička | `src/components/layout/` |
| Statický obsah | `src/data/` |
| Sdílené doménové typy | `src/types/` |
| Veřejné assety | `public/` |
| Lidská dokumentace | `README.md` |
| Instrukce agentů | `AGENTS.md` |

Nevytvářej duplicitní zdroje pravdy. Navigační položky například upravuj v `src/data/navigation.ts`, ne nezávisle na několika místech.

## 6. Architektonická pravidla

### 6.1 Server Components jako výchozí stav

- Všechny komponenty jsou serverové, dokud nepotřebují stav, efekty, event handlery nebo browser API.
- `"use client"` umísti na nejnižší možnou hranici.
- Neměň celou stránku nebo layout na klientskou komponentu kvůli jednomu interaktivnímu prvku.
- Props přes klientskou hranici musejí být serializovatelné.
- Statický obsah nehydratuj bez důvodu.

### 6.2 Odpovědnosti adresářů

- `src/app`: routing, metadata, layouty a skládání stránek.
- `src/components/layout`: rám stránky.
- `src/components/sections`: samostatné obsahové sekce.
- `src/components/ui`: malé skutečně znovupoužitelné prvky.
- `src/components/projects`: komponenty domény realizací.
- `src/data`: statická data bez JSX a bez vizuální logiky.
- `src/types`: sdílené doménové typy.

Nevytvářej adresář ani abstrakci pouze „pro budoucnost“. Nová vrstva musí mít aktuální, pojmenovatelnou odpovědnost.

### 6.3 Komponenty

- Komponenta má řešit jednu rozpoznatelnou část rozhraní.
- Upřednostni kompozici před komplikovanými konfiguračními props.
- Nezaváděj univerzální komponentu kvůli jedinému použití.
- Nepřesouvej krátký statický markup do komponenty, pokud to nezlepšuje pojmenování nebo čitelnost.
- Složité opakované prvky vykresluj z typovaných dat.

### 6.4 Data

- Obsah opakovaných sekcí drž v `src/data`.
- Data nesmějí importovat React ani obsahovat JSX.
- Typy mají vyjadřovat doménová omezení, ne pouze kopírovat `string` pro každé pole.
- Slugy jsou stabilní, malými písmeny, bez diakritiky a oddělené pomlčkami.

## 7. TypeScript pravidla

- Zachovej `strict: true`.
- Nepoužívej `any`. Pokud je typ skutečně neznámý, použij `unknown` a zúžení.
- Neumlčuj chyby pomocí `@ts-ignore`; oprav příčinu. Výjimečné `@ts-expect-error` musí mít vysvětlení.
- Preferuj `type` pro datové tvary a uniony; drž se existující konvence.
- Props pojmenuj a typuj explicitně, pokud nejsou triviální a lokální.
- Veřejná data a mapované položky musí mít stabilní klíč, nikoli index pole.
- Používej alias `@/*` pro importy ze `src`.
- Relativní import používej pro sousední soubory, zejména CSS Module.

## 8. CSS a designový systém

- Globální CSS patří pouze do `src/app/globals.css`.
- Styly komponent drž v sousedním `*.module.css`.
- Opakované systémové hodnoty přidávej jako CSS custom properties pod `:root`.
- Používej existující tokeny `--color-*`, `--space-*`, `--container` a `--page-gutter`.
- Nevkládej nahodilé barvy, pokud odpovídají existujícímu tokenu.
- Piš mobile-first; širší změny přidávej převážně přes `min-width`.
- Preferuj Grid, Flexbox, `clamp()`, `min()`, `max()` a přirozený tok dokumentu.
- Vyhýbej se pevným výškám pro textový obsah.
- Ověřuj horizontální overflow na mobilu.
- Animace musí být střídmé a respektovat `prefers-reduced-motion`.
- Nepřidávej CSS framework ani CSS-in-JS bez výslovného rozhodnutí uživatele.

## 9. SEO pravidla

Každá veřejná změna musí zachovat nebo zlepšit:

- sémantické HTML;
- právě jeden obsahový `h1` na stránku;
- logickou hierarchii `h2` a `h3`;
- popisný title a description;
- crawlovatelný obsah v serverovém HTML;
- popisné interní odkazy;
- stabilní a čitelné URL;
- alternativní texty obsahových obrázků;
- výkon a stabilitu layoutu.

Pravidla metadat:

- Globální výchozí hodnoty patří do kořenového layoutu.
- Specifické stránky mají vlastní metadata.
- Nevymýšlej produkční doménu, canonical URL, adresu, telefon ani firemní údaje.
- `metadataBase` přidej až po potvrzení domény.
- Projektové detaily mají mít unikátní title, description a Open Graph obsah.
- Strukturovaná data musejí odpovídat skutečným a potvrzeným údajům.

## 10. Přístupnost

- Používej správné HTML prvky podle významu.
- Odkaz naviguje; tlačítko spouští akci.
- Interaktivní prvky musejí fungovat klávesnicí.
- Zachovej viditelný focus styl.
- Ikona bez samostatného významu má `aria-hidden="true"`.
- Obrázek s významem má konkrétní `alt`; dekorativní obrázek má `alt=""`.
- Nepřidávej ARIA, pokud nativní HTML řeší stejný význam lépe.
- Formulářové prvky musejí mít skutečné labely a srozumitelné chyby.
- Mobilní dotykové cíle navrhuj dostatečně velké.
- Barevný kontrast musí být čitelný a informace nesmí záviset pouze na barvě.
- Po interaktivní změně ověř focus management a stav pro screen reader.

## 11. Obrázky a fonty

- Obsahové bitmapy standardně vykresluj přes `next/image`.
- Zadej rozměry nebo stabilní poměr stran a správný `sizes` atribut.
- `priority` nebo odpovídající moderní API použij pouze pro skutečný LCP obrázek a až po přečtení lokální dokumentace.
- Mock fotografie označuj jako dočasné a nevydávej je za reference klienta.
- Nevkládej vzdálené domény obrázků do konfigurace bez důvodu.
- Preferuj lokální `woff2` font s českou diakritikou a ověřenou licencí.
- Před použitím `next/font` přečti lokální dokumentaci instalované verze.
- Zabraň layout shiftům způsobeným obrázky nebo fonty.

## 12. Obsahová pravidla

- Veřejný text piš česky, přirozeně a bez generických marketingových klišé.
- Netvrď neověřené reference, počty zakázek, rychlost dodání ani jiné obchodní údaje.
- Nevymýšlej kontakty, adresu, IČO, ceny nebo zákaznická loga.
- Dočasný text formuluj tak, aby bylo jasné, že jde o pracovní obsah.
- Značku zapisuj jako „Prevyš“, není-li součástí logotypu nebo přesného názvu.
- Klíčová slova používej přirozeně; neprováděj keyword stuffing.

## 13. Výkon

- Nepřidávej klientský JavaScript bez skutečné interaktivity.
- Nepřidávej závislost, pokud několik jednoduchých řádků pokrývá stejnou potřebu bezpečněji.
- Používej statické generování, když se data nemění při požadavku.
- Vyhýbej se zbytečným providerům, globálnímu stavu a barrel exportům, které zhoršují hranice modulů.
- Optimalizuj obrázky a nepreloaduj obsah mimo první viewport bez důvodu.
- Sleduj LCP, CLS a INP při vizuálních a interaktivních změnách.

## 14. Závislosti a konfigurace

Před přidáním balíčku:

1. ověř, že problém neřeší platforma, React, Next.js nebo malé lokální řešení;
2. zvaž velikost, údržbu, bezpečnost a dopad na klientský bundle;
3. vysvětli důvod změny;
4. použij `pnpm`;
5. commituj odpovídající změnu `pnpm-lock.yaml`.

Neupravuj `next.config.ts`, ESLint nebo TypeScript konfiguraci jen proto, abys skryl chybu. Konfigurace se mění pouze kvůli vědomému projektovému rozhodnutí.

## 15. Validace změn

### Povinné kontroly pro změnu kódu

```bash
pnpm lint
pnpm build
```

### Doplňkové kontroly podle typu změny

- UI/CSS: vizuálně ověř minimálně 390 px a 1440 px.
- Responzivita: ověř `scrollWidth === viewport width` nebo ekvivalentní kontrolu overflow.
- Navigace: otestuj kotvy, odkazy, focus a klávesnici.
- Metadata: ověř title, description, jazyk a počet `h1`.
- Interaktivita: otestuj otevření, zavření, Escape, kliknutí mimo prvek a návrat focusu podle potřeby.
- Obrázky: ověř rozměry, `sizes`, alt text a layout shift.
- Data: ověř prázdný stav a neplatný slug, pokud jsou relevantní.

Pokud kontrolu nelze spustit, jasně uveď proč. Netvrď, že test prošel, pokud nebyl spuštěn.

## 16. Git a práce s existujícími změnami

- Před úpravou zkontroluj `git status --short`.
- Předpokládej, že existující změny patří uživateli.
- Nevracej, nepřepisuj ani neformátuj nesouvisející soubory.
- Nepoužívej destruktivní příkazy jako `git reset --hard` nebo `git checkout --` bez výslovného souhlasu.
- Nevytvářej commit, branch ani push bez požadavku uživatele.
- Necommituj `.env`, tajné hodnoty, build výstup `.next` ani systémové soubory.

## 17. Dokumentace

Aktualizuj `README.md`, pokud změna ovlivní:

- instalaci nebo požadavky prostředí;
- dostupné skripty;
- adresářovou strukturu;
- architekturu nebo tok dat;
- environment variables;
- deployment;
- hlavní vývojové konvence.

Aktualizuj `AGENTS.md`, pokud se mění závazný pracovní postup nebo architektonická pravidla pro agenty. `CLAUDE.md` musí zůstat pouze odkazem `@AGENTS.md`; neduplikuj do něj instrukce.

Komentáře v kódu používej pro vysvětlení důvodu, omezení nebo nečekaného chování. Neopisuj zřejmý kód.

## 18. Zakázané zkratky

Bez výslovného požadavku nebo doložené potřeby:

- nepřidávej `"use client"` na celou stránku;
- nepoužívej `any`, `@ts-ignore` ani vypínání lint pravidel;
- nepoužívej inline styly pro běžný design;
- nepřidávej Tailwind, styled-components nebo UI framework;
- nepřidávej databázi, autentizaci, CMS ani state manager;
- nevkládej neověřená firemní fakta;
- nevytvářej falešné reference klientů;
- nevymýšlej produkční URL;
- nevkládej tajné hodnoty do kódu;
- neduplikuj data mezi komponentami;
- neoptimalizuj předčasně abstrakcemi bez reálného použití.

## 19. Definice hotové práce

Změna je hotová, pouze pokud:

- splňuje aktuální požadavek bez skrytého rozšíření rozsahu;
- respektuje současnou architekturu;
- používá aktuální API podle lokální dokumentace Next.js;
- TypeScript a ESLint nehlásí chyby;
- produkční build projde, pokud změna zasahuje kód;
- relevantní responzivní a přístupnostní stavy jsou ověřené;
- nevznikl zbytečný klientský JavaScript nebo závislost;
- dokumentace odpovídá změně;
- nesouvisející práce uživatele zůstala nedotčená;
- závěrečné shrnutí uvádí provedené kontroly a případná omezení.
