# Prevyš — prezentační web vyšívací společnosti

Prezentační web společnosti **Prevyš**, zaměřené na prémiové strojové vyšívání pro firmy, značky i jednotlivce. Projekt vzniká jako rychlý, přístupný a plně responzivní web s důrazem na obrazové realizace, srozumitelnou nabídku služeb, příběh společnosti, kontakt a dlouhodobě udržitelnou SEO architekturu.

Web je v současnosti v rané fázi vývoje. Je vytvořen technický základ, designové proměnné, globální styly, základní metadata a sémantická kostra domovské stránky. Obsah, fotografie, projektové detailní stránky, kontaktní údaje a finální vizuální identita budou doplňovány postupně.

## Obsah

- [Hlavní cíle projektu](#hlavní-cíle-projektu)
- [Aktuální stav](#aktuální-stav)
- [Technologický stack](#technologický-stack)
- [Požadavky na prostředí](#požadavky-na-prostředí)
- [První spuštění](#první-spuštění)
- [Dostupné příkazy](#dostupné-příkazy)
- [Struktura projektu](#struktura-projektu)
- [Architektura aplikace](#architektura-aplikace)
- [Tok dat a vykreslování](#tok-dat-a-vykreslování)
- [Styly a designový systém](#styly-a-designový-systém)
- [Responzivní přístup](#responzivní-přístup)
- [SEO](#seo)
- [Přístupnost](#přístupnost)
- [Práce s obrázky](#práce-s-obrázky)
- [Konvence vývoje](#konvence-vývoje)
- [Jak přidat novou sekci](#jak-přidat-novou-sekci)
- [Jak přidat novou stránku](#jak-přidat-novou-stránku)
- [Kontrola před odevzdáním změny](#kontrola-před-odevzdáním-změny)
- [Nasazení a konfigurace](#nasazení-a-konfigurace)
- [Známé mezery a další vývoj](#známé-mezery-a-další-vývoj)
- [Pravidla pro AI nástroje](#pravidla-pro-ai-nástroje)

## Hlavní cíle projektu

Projekt má splňovat následující cíle:

- prezentovat značku Prevyš moderním, minimalistickým způsobem;
- vysvětlit nabídku zakázkového a B2B vyšívání;
- ukázat vybrané realizace a umožnit přechod na jejich detail;
- přivést návštěvníka ke kontaktu nebo nezávazné poptávce;
- fungovat bez přihlášení a bez zbytečně složitého backendu;
- poskytovat kvalitní HTML pro vyhledávače už při prvním načtení;
- být použitelný na telefonu, tabletu i širokém desktopu;
- udržet co nejmenší množství JavaScriptu odesílaného do prohlížeče;
- zůstat čitelný a rozšiřitelný pro dalšího vývojáře.

## Aktuální stav

Hotovo:

- inicializace Next.js projektu s App Routerem a TypeScriptem;
- globální barevné, prostorové a typografické proměnné;
- základní CSS reset;
- český kořenový layout;
- statická SEO a Open Graph metadata;
- responzivní hlavička, přístupné mobilní menu, obrazový hero, kostra obsahových sekcí a patička;
- navržená sekce O nás s hodnotami značky;
- kontrastní kontaktní sekce s dočasnými údaji a stylizovanou mapou;
- dvouúrovňový carousel vybraných realizací s lokálními testovacími obrázky;
- kompaktní responzivní mřížka šesti služeb s vlastními SVG ikonami a krátkými popisy;
- datová vrstva pro navigaci a sekce domovské stránky;
- základní TypeScript typy;
- kontrola sestavení, lintingu a šířek 390 px a 1440 px.

Zatím chybí zejména:

- finální logo a značkový font;
- skutečné fotografie a optimalizované obrazové zdroje;
- galerie realizací a detailní stránky projektů;
- finální texty služeb a potvrzený příběh společnosti;
- skutečné kontaktní údaje, poloha a případný formulář;
- `sitemap`, `robots` soubor a strukturovaná data LocalBusiness;
- produkční doména a canonical URL;
- finální Open Graph obrázek;
- automatizované testy.

## Technologický stack

### Next.js 16 s App Routerem

Next.js zajišťuje routing podle souborové struktury, statické generování, serverové React komponenty, správu metadat a optimalizaci budoucích obrázků. Pro prezentační web je důležité, že lze většinu obsahu vygenerovat do hotového HTML již při sestavení.

Používáme **App Router** v adresáři `src/app`. Nepoužíváme starší `pages` router.

### React 19

React slouží ke skládání rozhraní z komponent. Komponenty jsou ve výchozím stavu serverové. Direktiva `"use client"` se přidává pouze tehdy, když komponenta skutečně potřebuje stav, efekt nebo API prohlížeče.

### TypeScript 5

TypeScript běží v přísném režimu (`strict: true`). Typy popisují například navigační položky a obsahové sekce. Jejich účelem je zachytit neplatná data nebo špatná propojení ještě před spuštěním aplikace.

### CSS Modules a globální CSS

- `globals.css` obsahuje pouze skutečně globální pravidla: designové proměnné, reset a základ dokumentu.
- Soubory `*.module.css` obsahují styly konkrétní stránky nebo komponenty.
- Tailwind ani CSS-in-JS nejsou součástí projektu.
- Názvy tříd jsou lokálně izolované, takže se mezi komponentami nekříží.

### pnpm

`pnpm` spravuje závislosti. Soubor `pnpm-lock.yaml` musí být verzovaný, protože zajišťuje reprodukovatelné instalace. V jednom repozitáři nekombinujte `pnpm` s npm nebo Yarnem a nevytvářejte další lockfile.

### ESLint

ESLint používá doporučená pravidla Next.js pro Core Web Vitals a TypeScript. Kontroluje problematické konstrukce a část chyb, které by mohly ovlivnit kvalitu nebo výkon aplikace.

## Požadavky na prostředí

Doporučené lokální prostředí:

- Node.js 22 LTS;
- pnpm 10 nebo kompatibilní novější verze;
- moderní prohlížeč;
- Git.

Použité verze lze ověřit:

```bash
node --version
pnpm --version
```

Projekt byl založen s Node.js `22.22.2` a pnpm `10.6.5`.

## První spuštění

### 1. Instalace závislostí

V kořenovém adresáři projektu spusťte:

```bash
pnpm install
```

Příkaz načte verze podle `pnpm-lock.yaml`.

### 2. Vývojový server

```bash
pnpm dev
```

Web bude standardně dostupný na [http://localhost:3000](http://localhost:3000). Změny zdrojových souborů se za běhu promítají automaticky.

### 3. Ověření před vývojem

```bash
pnpm lint
pnpm build
```

Oba příkazy mají na čisté větvi skončit bez chyby.

## Dostupné příkazy

| Příkaz | Účel |
| --- | --- |
| `pnpm dev` | Spustí lokální vývojový server s Turbopackem. |
| `pnpm build` | Vytvoří optimalizované produkční sestavení a provede TypeScript kontrolu. |
| `pnpm start` | Spustí již vytvořené produkční sestavení. Nejdříve je nutné spustit `pnpm build`. |
| `pnpm lint` | Zkontroluje celý projekt pomocí ESLintu. |

Samostatný příkaz `typecheck` zatím není v `package.json`. Typovou kontrolu provádí `pnpm build`.

## Struktura projektu

```text
prevys/
├── public/                     # Veřejné statické soubory
├── src/
│   ├── app/
│   │   ├── favicon.ico         # Výchozí ikona webu
│   │   ├── globals.css         # Reset, tokeny a globální pravidla
│   │   ├── layout.tsx          # Kořen HTML dokumentu a globální metadata
│   │   ├── page.module.css     # Styly domovské stránky
│   │   └── page.tsx            # Domovská trasa `/`
│   ├── components/
│   │   └── layout/
│   │       ├── SiteHeader.*    # Hlavička a hlavní navigace
│   │       └── SiteFooter.*    # Patička a sekundární navigace
│   ├── data/
│   │   ├── home.ts             # Obsah sekcí domovské stránky
│   │   └── navigation.ts       # Navigační položky
│   └── types/
│       └── site.ts             # Sdílené doménové typy
├── AGENTS.md                   # Závazné instrukce pro AI nástroje
├── CLAUDE.md                   # Odkaz na AGENTS.md
├── eslint.config.mjs           # ESLint konfigurace
├── next.config.ts              # Konfigurace Next.js
├── package.json                # Skripty a závislosti
├── pnpm-lock.yaml              # Uzamčené verze závislostí
├── pnpm-workspace.yaml         # Nastavení pnpm workspace
└── tsconfig.json               # TypeScript konfigurace a alias `@/*`
```

Výchozí SVG soubory v `public/` pocházejí z generátoru Next.js a aktuální web je nepoužívá. Mohou být odstraněny při úklidu obrazových podkladů.

## Architektura aplikace

Architektura je záměrně jednoduchá. Projekt nemá databázi, API ani globální správu stavu, protože je zatím nepotřebuje.

### Vrstva tras a skládání stránky — `src/app`

Adresář `app` představuje veřejné URL webu:

- `app/page.tsx` odpovídá trase `/`;
- `app/layout.tsx` obaluje všechny stránky;
- budoucí `app/realizace/[slug]/page.tsx` může představovat detail projektu.

Soubor `page.tsx` má stránku skládat. Neměl by se změnit v úložiště rozsáhlých dat ani v obří monolitickou komponentu.

### Prezentační vrstva — `src/components`

Komponenty obsahují samostatné části rozhraní. Současné komponenty `SiteHeader` a `SiteFooter` patří do `components/layout`, protože tvoří rám stránky.

Budoucí doporučené skupiny:

- `components/layout` — hlavička, patička, mobilní navigace;
- `components/sections` — hero, služby, proces, kontakt;
- `components/ui` — skutečně znovupoužitelné drobné prvky;
- `components/projects` — karty a galerie realizací.

Nevytvářejte obecnou komponentu pouze kvůli jednomu krátkému použití. Abstrakce má vzniknout až tehdy, když pojmenovává skutečný koncept nebo odstraňuje smysluplné opakování.

### Obsahová vrstva — `src/data`

Statická data jsou oddělená od JSX. Díky tomu lze:

- snáze upravovat texty;
- mapovat opakující se prvky;
- typově kontrolovat obsah;
- později vyměnit lokální data za CMS bez kompletního přepisu komponent.

Data nemají obsahovat JSX elementy ani vizuální logiku.

### Typová vrstva — `src/types`

Zde jsou doménové typy sdílené mezi daty a komponentami. Typy `Project`, `ProjectImage` a `Service` drží stejný datový kontrakt mezi obsahovými soubory a prezentačními komponentami. Typy specifické pouze pro jednu komponentu mohou zůstat přímo u této komponenty.

### Statické soubory — `public`

Obsah adresáře `public` je dostupný od kořene webu. Soubor `public/images/hero.webp` by byl dostupný jako `/images/hero.webp`.

## Tok dat a vykreslování

Aktuální tok domovské stránky:

```text
src/data/*.ts
      ↓ typová kontrola přes src/types/site.ts
src/app/page.tsx
      ↓ skládá
SiteHeader + obsahové sekce + SiteFooter
      ↓
Next.js vygeneruje statické HTML pro `/`
```

Aktuální komponenty neobsahují `"use client"`. Na klienta se proto neposílá JavaScript kvůli vykreslení statického obsahu.

Interaktivní funkce, například otevření mobilního menu, pravděpodobně vyžadují malou klientskou komponentu. Klientská hranice má být co nejníže: není důvod měnit celou stránku nebo celý layout na klientskou komponentu.

## Styly a designový systém

### Designové tokeny

Základ vizuálního systému je v `src/app/globals.css` pod `:root`:

- `--color-*` — barvy pozadí, textu, linek a akcí;
- `--space-*` — jednotná škála mezer;
- `--font-sans` — globální font stack;
- `--container` — maximální šířka obsahu;
- `--page-gutter` — responzivní boční odsazení;
- `--radius-*` — poloměry rohů.

Pokud má hodnota systémový význam a opakuje se, přidejte token. Jednorázové rozměry není nutné automaticky převádět na proměnnou.

### Typografie

Projekt nyní používá systémový sans-serif stack:

```css
--font-sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
```

Je to dočasná, ale stabilní volba bez síťové závislosti. Po výběru značkového fontu preferujte lokální `woff2` soubory a `next/font/local`. Je nutné ověřit licenci fontu a podporu české diakritiky.

### CSS Modules

Komponenta a její modul mají stejné základní jméno:

```text
SiteHeader.tsx
SiteHeader.module.css
```

Globální selektory a tokeny patří do `globals.css`. Konkrétní layout komponenty patří do jejího modulu.

## Responzivní přístup

Styly jsou psané mobile-first. Výchozí pravidla musí fungovat na úzké obrazovce a širší varianty se přidávají přes `min-width` tam, kde je změna layoutu skutečně potřeba.

Orientační kontrolní šířky:

- 360 px — menší telefon;
- 390 až 430 px — běžný moderní telefon;
- 768 px — tablet;
- 1024 až 1280 px — notebook;
- 1440 px — desktop;
- 1920 px — široká obrazovka.

Nejde o seznam povinných breakpointů. Rozhraní má fungovat i mezi nimi. Preferujte:

- `clamp()` pro plynulou typografii a mezery;
- Grid a Flexbox;
- pružné šířky s rozumným `max-width`;
- test na horizontální přetékání;
- dostatečně velké dotykové cíle.

## SEO

SEO je součást architektury, nikoliv závěrečný doplněk.

Aktuálně je v `src/app/layout.tsx` definováno:

- české `lang="cs"`;
- výchozí title a title template;
- description;
- základní keywords;
- Open Graph title, description, locale a site name;
- povolení `index` a `follow`.

Další plánované kroky:

- nastavit `metadataBase` po potvrzení produkční domény;
- přidat canonical URL;
- vytvořit `app/sitemap.ts` a `app/robots.ts`;
- vytvořit finální Open Graph obrázek;
- doplnit strukturovaná data `LocalBusiness` nebo vhodnější specializaci;
- generovat unikátní metadata detailů realizací;
- používat popisné URL a smysluplné alternativní texty obrázků.

Každá stránka má mít právě jeden obsahový `h1`. Nadpisy se nesmějí volit podle vizuální velikosti, ale podle struktury dokumentu.

## Přístupnost

Minimální standard projektu:

- sémantické HTML (`header`, `nav`, `main`, `section`, `footer`);
- viditelný stav `:focus-visible`;
- ovládání interaktivních prvků klávesnicí;
- dostatečný barevný kontrast;
- smysluplné názvy navigací přes `aria-label`;
- dekorativní ikony skryté pomocí `aria-hidden="true"`;
- respektování `prefers-reduced-motion`;
- žádný význam sdělený pouze barvou;
- popisné alternativní texty obsahových obrázků;
- prázdný `alt=""` pouze u skutečně dekorativních obrázků.

Odkaz má navigovat. Tlačítko má provádět akci. Nezaměňujte je pouze kvůli stylování.

## Práce s obrázky

Pro obsahové fotografie používejte komponentu `next/image`, pokud neexistuje konkrétní důvod pro běžný `<img>`.

Při přidávání obrázku:

- určete rozměry nebo stabilní poměr stran;
- zvolte správný `sizes` atribut pro responzivní varianty;
- používejte moderní zdrojové formáty;
- hero obrázek může mít vyšší prioritu, ostatní mají zůstat lazy-loaded;
- popište obsah a účel obrázku, neopakujte mechanicky okolní text;
- neoptimalizujte malá SVG loga přes bitmapový pipeline.

Mock obrázky musejí být později snadno nahraditelné a nesmějí být vydávány za skutečné reference společnosti.

## Konvence vývoje

### Importy

Pro importy ze `src` používejte alias `@/*`:

```ts
import { navigation } from "@/data/navigation";
```

Relativní import je vhodný pro sousední modul, například CSS soubor komponenty:

```ts
import styles from "./SiteHeader.module.css";
```

### Pojmenování

- React komponenty: `PascalCase`;
- soubory komponent: `PascalCase.tsx`;
- CSS Modules komponent: `PascalCase.module.css`;
- proměnné a funkce: `camelCase`;
- typy: `PascalCase`;
- URL segmenty a assety: malá písmena a pomlčky;
- ID sekcí: krátké české slugs bez diakritiky.

### Serverové a klientské komponenty

Komponenty jsou serverové, dokud nepotřebují:

- React state nebo effect;
- event handlery;
- API dostupné pouze v prohlížeči.

`"use client"` nepřidávejte preventivně. Props předávané přes klientskou hranici musejí být serializovatelné.

### Závislosti

Novou závislost přidávejte pouze v případě, že přináší jasnou hodnotu, kterou nelze rozumně pokrýt existujícím stackem. U malé prezentační stránky je cena závislosti často vyšší než několik řádků vlastního kódu.

## Jak přidat novou sekci

Nová obsahová sekce domovské stránky:

1. Pro opakovatelný obsah vytvořte nebo rozšiřte odpovídající soubor v `src/data`, například `src/data/services.ts`.
2. Přidejte sdílený datový typ do `src/types/site.ts`.
3. Vytvořte komponentu ve vlastní doménové složce v `src/components`, například `src/components/services`.
4. Přidejte navigační položku do `src/data/navigation.ts`, pokud má být sekce v menu.
5. Připojte sekci v `src/app/page.tsx` a stylujte ji samostatným CSS modulem.
6. Ověřte pořadí nadpisů, kotvu, mobilní layout, focus stav a chování obrázků.

## Jak přidat novou stránku

Například stránka `/realizace`:

```text
src/app/realizace/page.tsx
```

Detail projektu s dynamickým slugem:

```text
src/app/realizace/[slug]/page.tsx
```

Před implementací dynamické trasy je nutné podle pravidel v `AGENTS.md` přečíst aktuální lokální dokumentaci Next.js. V Next.js 16 jsou některá route API asynchronní a nelze slepě použít postupy ze starších verzí.

Stránka má doplnit vlastní metadata. Pro statická data realizací bude vhodné generovat parametry při buildu.

## Kontrola před odevzdáním změny

Minimálně spusťte:

```bash
pnpm lint
pnpm build
```

Dále podle rozsahu změny ručně ověřte:

- mobilní a desktopový layout;
- absenci horizontálního scrollu;
- ovládání klávesnicí;
- správný počet a hierarchii nadpisů;
- funkčnost interních kotev a odkazů;
- konzoli prohlížeče;
- title, description a případná route metadata;
- zda nedošlo k nechtěnému přidání klientského JavaScriptu.

## Nasazení a konfigurace

Projekt zatím nemá zvolenou produkční platformu ani doménu. Nejjednodušší možností je Vercel, ale aplikaci lze nasadit na libovolné prostředí podporující Next.js a Node.js.

Obecný produkční postup:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

### Lokální předváděcí balíček

Konfigurace `output: "standalone"` v `next.config.ts` nechává při buildu vytvořit minimální produkční server v `.next/standalone`. Pro předání náhledu bez instalace projektových závislostí je potřeba:

1. spustit `pnpm build`;
2. zkopírovat obsah `.next/standalone` do samostatné složky;
3. přidat `public` a `.next/static` na odpovídající místa ve výsledné složce;
4. přidat soubory z `demo` a celý adresář zabalit do ZIPu.

Příjemce potřebuje pouze Node.js 20.9 nebo novější. Výsledný server se spouští příkazem `node server.js`; soubory `START-MAC.command` a `START-WINDOWS.bat` tento krok zjednodušují pro netechnické uživatele. Balíček je určený k lokálnímu prohlížení návrhu, nikoliv jako náhrada veřejného hostingu.

Projekt aktuálně nevyžaduje proměnné prostředí. Až vzniknou:

- jejich názvy zdokumentujte v tomto README;
- vytvořte verzovaný `.env.example` bez tajných hodnot;
- tajné hodnoty nikdy necommitujte;
- veřejné hodnoty používejte s prefixem `NEXT_PUBLIC_` pouze tehdy, když musejí být dostupné v prohlížeči.

## Známé mezery a další vývoj

Doporučené pořadí dalších kroků:

1. potvrdit logo, font a finální text hero sekce;
2. navrhnout datový model realizace;
3. vytvořit galerii a detailní stránky realizací;
4. doplnit služby a proces zakázky;
5. doplnit autentický příběh společnosti;
6. přidat kontakty, mapu a poptávkovou cestu;
7. dokončit technické SEO a strukturovaná data;
8. provést výkonnostní, přístupnostní a obsahový audit;
9. připravit produkční nasazení.

## Pravidla pro AI nástroje

Závazné instrukce pro automatizované nástroje jsou v [AGENTS.md](./AGENTS.md). `CLAUDE.md` pouze odkazuje na stejný soubor, aby projekt neměl dvě odlišné sady pravidel.

Při rozporu mezi README a `AGENTS.md` se pro způsob provedení změny použije `AGENTS.md`; README popisuje projekt pro vývojáře, zatímco `AGENTS.md` definuje provozní pravidla agentů.
