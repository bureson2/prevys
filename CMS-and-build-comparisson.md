# CMS a strategie aktualizace webu — srovnání pro Prevyš

Tento dokument shrnuje možnosti budoucí správy projektů a obrázků bez nutnosti, aby redaktorky společnosti Prevyš pracovaly s Gitem, zdrojovým kódem nebo ručně spouštěly produkční build.

Dokument je rozhodovací podklad. CMS zatím není součástí projektu a současný web nadále používá lokální typovaná data.

## 1. Cíl

Budoucí řešení by mělo umožnit oprávněným uživatelkám:

- vytvořit nový projekt;
- upravit nebo skrýt existující projekt;
- nahrát úvodní obrázek a galerii;
- nahradit obrázek bez zásahu vývojáře;
- měnit pořadí fotografií;
- upravit název, popis, kategorii a SEO údaje;
- uložit rozepsaný koncept;
- před publikováním zobrazit náhled;
- publikovat změnu bez práce s terminálem;
- aktualizovat web automaticky a s co nejkratším čekáním.

Vývojář má nadále kontrolovat komponenty, vizuální systém, datový model a způsob vykreslování. Redaktorky mají spravovat obsah v bezpečně omezené administraci.

## 2. Předpokládaný redakční workflow

```text
Redaktorka se přihlásí do CMS
        ↓
Vytvoří nebo upraví projekt
        ↓
Nahraje obrázky a doplní jejich alternativní texty
        ↓
Zkontroluje draft v náhledu webu
        ↓
Klikne na Publikovat
        ↓
CMS automaticky upozorní Next.js
        ↓
Web zneplatní relevantní cache nebo spustí deployment
        ↓
Nová verze projektu se zobrazí návštěvníkům
```

Redaktorka v tomto procesu nepotřebuje přístup do Git repozitáře ani hostingu.

## 3. Příklad datového modelu projektu

CMS by mohl pro každý projekt nabízet následující pole:

| Pole | Účel |
| --- | --- |
| Název | Veřejný název realizace. |
| Slug | Stabilní část URL, například `firemni-mikiny-gymbeam`. |
| Krátký popis | Text pro kartu realizace a SEO výpis. |
| Detailní text | Obsah detailní stránky. |
| Kategorie | Například B2B, kusová výroba nebo merch. |
| Úvodní obrázek | Hlavní fotografie karty a detailu. |
| Galerie | Seřazený seznam dalších fotografií. |
| Alternativní texty | Povinné popisy významových obrázků. |
| Klient | Volitelné pole; zobrazovat pouze se souhlasem. |
| Datum realizace | Volitelné datum nebo rok. |
| Zvýrazněný projekt | Určuje zobrazení na domovské stránce. |
| SEO title | Volitelný specifický titulek stránky. |
| SEO description | Volitelný popis pro vyhledávače. |
| Stav | Draft, publikováno nebo archivováno. |

Datový model musí oddělovat obsah od vizuálního rozložení. Redaktorka má například vybrat „úvodní obrázek“, nikoliv ručně zadávat CSS rozměry.

## 4. Strategie aktualizace webu

### Varianta A — automatický kompletní rebuild

Po publikování odešle CMS webhook na Deploy Hook hostingu. Hosting stáhne kód, načte aktuální obsah z CMS, sestaví celý web a nasadí novou verzi.

```text
Publikování v CMS
→ webhook
→ nový produkční build
→ atomické nasazení nové verze
```

#### Výhody

- nejjednodušší mentální model;
- výsledkem jsou staticky vygenerované stránky;
- minimální runtime logika;
- případná chyba buildu nepoškodí poslední funkční verzi;
- vhodné pro malý web s několika desítkami stránek.

#### Nevýhody

- změna se zobrazí až po dokončení buildu;
- při každé úpravě se sestavuje celý web;
- časté drobné změny mohou vytvářet mnoho deploymentů;
- s růstem počtu projektů může růst doba sestavení.

#### Vhodnost pro Prevyš

Dobrá počáteční varianta, pokud bude obsah měněn jen několikrát za měsíc a web bude mít relativně málo realizací.

Vercel podporuje Deploy Hooks určené mimo jiné pro automatické deploymenty při změně obsahu v headless CMS. URL deploy hooku je nutné chránit podobně jako tajný token.

Oficiální dokumentace: [Vercel Deploy Hooks](https://vercel.com/docs/deploy-hooks)

### Varianta B — ISR a on-demand revalidation

Next.js stránky zůstávají rychlé a cachované. Po publikování CMS zavolá zabezpečený Route Handler. Ten zneplatní pouze data nebo cesty, kterých se změna týká.

```text
Publikován projekt
→ CMS webhook
→ zabezpečený Next.js endpoint
→ zneplatnění tagu `projects`
→ zneplatnění tagu `project:<slug>`
→ aktualizace relevantních stránek
```

Příklady cache tagů:

```text
projects
featured-projects
project:gymbeam-firemni-kolekce
```

Změna jednoho projektu může aktualizovat:

- detail daného projektu;
- seznam všech realizací;
- vybrané realizace na domovské stránce.

Sekce O nás nebo Kontakt se při této změně nemusejí znovu generovat.

#### Výhody

- není nutný kompletní rebuild;
- velmi rychlé načítání pro návštěvníky;
- aktualizuje se pouze relevantní obsah;
- dobře škáluje s rostoucím počtem projektů;
- při chybě aktualizace může zůstat dostupná poslední funkční cache.

#### Nevýhody

- složitější implementace a testování cache;
- webhook musí být ověřený tajným klíčem nebo podpisem;
- je nutné přesně definovat vazby mezi daty a cache tagy;
- podle strategie se první návštěvě může krátce zobrazit starší obsah, zatímco se nový obsah načte na pozadí.

#### Vhodnost pro Prevyš

Preferovaná dlouhodobá varianta. Nabízí nejlepší poměr rychlosti, aktuálnosti a jednoduchosti redakční práce.

Next.js podporuje časovou i on-demand revalidaci. Pro CMS obsah doporučuje delší cache a cílenou aktualizaci po skutečné změně obsahu.

Oficiální dokumentace:

- [Next.js — Revalidating](https://nextjs.org/docs/app/getting-started/revalidating)
- [Next.js — Incremental Static Regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- [Next.js — revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag)
- [Next.js — revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath)

### Varianta C — dynamické načítání bez cache

Next.js při každé návštěvě načte aktuální data z CMS.

```text
Návštěvník otevře stránku
→ Next.js požádá CMS o obsah
→ stránka se vykreslí z aktuálních dat
```

#### Výhody

- publikovaná data jsou dostupná prakticky okamžitě;
- není nutné řešit invalidaci cache;
- jednoduché chování při vývoji.

#### Nevýhody

- každá návštěva závisí na rychlosti a dostupnosti CMS;
- vyšší počet API požadavků;
- potenciálně horší odezva;
- menší odolnost při výpadku CMS;
- zbytečné pro obsah, který se mění jen občas.

#### Vhodnost pro Prevyš

Nedoporučeno jako hlavní produkční strategie. Prezentační web nepotřebuje načítat projekty v reálném čase při každé návštěvě.

## 5. Srovnání build strategií

| Kritérium | Celý rebuild | ISR / revalidace | Dynamické načítání |
| --- | --- | --- | --- |
| Nutný ruční zásah | Ne | Ne | Ne |
| Kompletní build po změně | Ano | Ne | Ne |
| Rychlost publikování | Desítky sekund až minuty | Sekundy až první další požadavek | Prakticky okamžitě |
| Rychlost pro návštěvníka | Výborná | Výborná | Závisí na CMS |
| Odolnost při výpadku CMS | Vysoká | Vysoká díky cache | Nižší |
| Implementační složitost | Nízká | Střední | Nízká až střední |
| Vhodnost při větším množství projektů | Střední | Vysoká | Střední |
| Doporučení pro Prevyš | Dobrá startovní možnost | Preferovaná varianta | Nedoporučeno |

## 6. Srovnání CMS

### Sanity

Sanity poskytuje strukturovaný obsahový backend, správu obrázků, přizpůsobitelné Studio, drafty, spolupráci a oficiální integraci s Next.js App Routerem.

Současná oficiální integrace `next-sanity` podporuje:

- Server Components a App Router;
- Draft Mode;
- vizuální editaci;
- live aktualizace;
- cachování a tagovou nebo cestovou revalidaci;
- validaci webhooků;
- CDN transformace obrázků;
- volitelně Studio vložené přímo do Next.js aplikace.

#### Výhody

- velmi dobré pro přesně definovaný typ „projekt“;
- silná kontrola datového modelu a validací;
- přehledná práce s obrázky a galeriemi;
- těsná integrace s Next.js;
- možnost administraci přizpůsobit potřebám Prevyše;
- obsah lze v budoucnu používat i v jiné aplikaci.

#### Nevýhody

- první nastavení schémat a Studio vyžaduje vývojáře;
- administrace není automaticky totožná s vizuálním rozložením webu;
- pokročilá vizuální editace přidává integrační práci.

#### Hodnocení pro Prevyš

**Doporučená varianta.** Dobře odpovídá projektům, galeriím, kategoriím a kontrolovanému publikačnímu procesu.

Oficiální dokumentace:

- [Sanity and Next.js](https://www.sanity.io/docs/nextjs/introduction)
- [Sanity Visual Editing](https://www.sanity.io/docs/visual-editing)

### Storyblok

Storyblok je headless CMS se silným Visual Editorem. Redaktorka může pracovat s náhledem webu, kliknout na konkrétní blok a otevřít jeho nastavení.

#### Výhody

- intuitivní vizuální editace stránky;
- náhled draftu pro desktop i mobil;
- koncepty, publikování a plánování;
- správa assetů a editor obrázků;
- webhooks pro aktualizaci cache nebo spuštění buildu;
- oficiální integrace s Next.js 16.

#### Nevýhody

- blokový model může svádět k příliš volnému skládání stránky;
- pro pevně strukturované realizace může být vizuální editor větší nástroj, než je nutné;
- preview prostředí a iframe vyžadují správné HTTPS a bezpečnostní nastavení.

#### Hodnocení pro Prevyš

Silná alternativa, pokud bude prioritou editace přímo v náhledu stránky nebo možnost přesouvat celé obsahové bloky.

Oficiální dokumentace:

- [Storyblok Visual Editor](https://www.storyblok.com/docs/concepts/visual-editor.html)
- [Storyblok + Next.js](https://www.storyblok.com/docs/guides/nextjs.html)
- [Storyblok Webhooks](https://www.storyblok.com/docs/concepts/webhooks)

### Vlastní administrace

Vlastní řešení by znamenalo vytvořit přihlášení, formuláře, databázi, upload obrázků a publikační workflow přímo v aplikaci.

#### Výhody

- absolutní kontrola nad rozhraním;
- žádná závislost na konkrétním CMS produktu;
- lze implementovat přesně požadovaný workflow.

#### Nevýhody

Je nutné samostatně řešit:

- přihlašování a obnovu hesla;
- oprávnění a role;
- zabezpečení uploadu;
- obrazové transformace a CDN;
- databázi a migrace;
- koncepty a publikování;
- historii změn;
- zálohy;
- audit a monitoring;
- průběžné bezpečnostní aktualizace.

#### Hodnocení pro Prevyš

**Nedoporučeno.** Náklady na implementaci a dlouhodobou údržbu by byly neúměrné velikosti prezentačního webu.

## 7. Souhrnné srovnání CMS

| Kritérium | Sanity | Storyblok | Vlastní administrace |
| --- | --- | --- | --- |
| Strukturované projekty | Výborné | Velmi dobré | Dle implementace |
| Vizuální editace stránky | Velmi dobrá po integraci | Hlavní přednost | Drahá na vývoj |
| Správa obrázků | Ano | Ano | Nutno vytvořit |
| Draft a publikování | Ano | Ano | Nutno vytvořit |
| Next.js integrace | Oficiální a těsná | Oficiální | Vlastní |
| Přizpůsobení administrace | Vysoké | Vysoké | Neomezené |
| Počáteční implementace | Střední | Střední | Vysoká |
| Dlouhodobá údržba | Nízká až střední | Nízká až střední | Vysoká |
| Doporučení | Preferováno | Silná alternativa | Nedoporučeno |

Konkrétní cenové plány je nutné porovnat až při rozhodnutí o implementaci. Ceny, limity uživatelů, assetů a webhooků se mohou měnit.

## 8. Obrázky a asset pipeline

Po zapojení CMS nebudou redakční obrázky ukládány v Git repozitáři. CMS je uloží do asset úložiště a bude je poskytovat přes CDN.

Očekávané výhody:

- upload přetažením;
- nahrazení obrázku bez změny kódu;
- automatické generování rozměrových variant;
- moderní obrazové formáty;
- ořez a výběr preferovaného bodu fotografie;
- možnost změnit pořadí galerie;
- menší Git repozitář;
- snadnější práce redaktorek.

Každý obsahový obrázek by měl mít:

- povinný alternativní text;
- volitelný popisek;
- informaci o účelu nebo pozici;
- stabilní poměr stran daný komponentou;
- případně hotspot pro responzivní ořez.

CMS obrázek optimalizuje nebo poskytne transformační URL. Next.js jej následně vykreslí přes `next/image`. Při vzdálených obrázcích je nutné povolit pouze přesné CMS domény v `next.config.ts`.

## 9. Doporučená cílová architektura

```text
Sanity Studio
├── Project
├── Project category
├── Site settings
└── Media assets
        ↓ Content API / Image CDN
Next.js
├── src/lib/sanity/          # klient, dotazy a pomocné funkce
├── src/app/realizace/       # seznam realizací
├── src/app/realizace/[slug] # detail projektu
├── Draft Mode              # neveřejný náhled konceptů
└── Route Handler webhooku  # bezpečná revalidace
        ↓
Vercel / Next.js Node runtime
```

### Doporučené cache tagy

```text
projects
featured-projects
project:<slug>
site-settings
```

Při publikování projektu webhook zneplatní tag `projects`, případně `featured-projects`, a konkrétní `project:<slug>`.

## 10. Bezpečnostní požadavky

- Webhook endpoint musí ověřovat tajný token nebo podpis CMS.
- Tajné hodnoty patří pouze do environment variables.
- Preview token nesmí být dostupný v klientském JavaScriptu.
- Produkční web musí načítat publikovaná data; drafty pouze v autorizovaném Draft Mode.
- Redaktorky mají dostat jen oprávnění potřebná pro správu obsahu.
- Upload musí být omezen na podporované typy a rozumné velikosti.
- Deploy Hook URL se nesmí commitovat ani zobrazovat ve veřejném rozhraní.
- Při smazání projektu je nutné určit chování URL a případnou redirect strategii.

## 11. Dopad na současný projekt

Současná implementace se nemusí zahazovat. Většina komponent, CSS, responzivní logiky a SEO základu zůstane použitelná.

Předpokládané změny:

1. Definovat CMS schéma projektu.
2. Vytvořit integrační vrstvu například `src/lib/sanity`.
3. Přesunout obsah realizací z `src/data` do CMS.
4. Zachovat TypeScript typy nebo je generovat z CMS schématu.
5. Vytvořit seznam `/realizace`.
6. Vytvořit dynamickou trasu `/realizace/[slug]`.
7. Přidat Draft Mode a náhled.
8. Přidat zabezpečený webhook a revalidaci.
9. Přidat dynamická metadata a Open Graph data projektu.
10. Otestovat cache, neplatné slugy, drafty a publikování.

Stávající `src/data` může během migrace sloužit jako fallback nebo jako prototyp budoucího CMS modelu.

## 12. Doporučené načasování

CMS není nutné zapojovat okamžitě. Nejvhodnější okamžik nastane po schválení:

- vizuální podoby karty realizace;
- struktury detailní stránky;
- povinných a volitelných polí projektu;
- způsobu řazení a zvýrazňování projektů;
- workflow draft → kontrola → publikování.

Do té doby je vhodné pokračovat s lokálními typovanými mock daty, ale navrhovat je tak, aby odpovídala budoucímu CMS schématu.

## 13. Doporučení

Pro Prevyš je doporučená kombinace:

1. **Sanity** jako headless CMS;
2. **Next.js App Router** jako frontend;
3. **ISR / tag-based on-demand revalidation** pro produkční obsah;
4. **Draft Mode a Visual Editing** pro kontrolu před publikováním;
5. **CMS Image CDN + next/image** pro fotografie;
6. **Vercel nebo jiný Next.js Node runtime**, nikoliv čistý static export.

Jako jednodušší první iteraci lze použít Sanity nebo Storyblok s automatickým kompletním rebuildem přes Deploy Hook. Později lze bez změny redakčního workflow přejít na cílenou ISR revalidaci.

Storyblok zůstává vhodnou alternativou, pokud budoucí uživatelky při testování jednoznačně preferují vizuální blokový editor před strukturovaným Sanity Studiem.

Vlastní administrační systém by měl být zvažován pouze tehdy, pokud se objeví specifické procesy, které běžné CMS nedokáže rozumně pokrýt.

## 14. Otázky před budoucím rozhodnutím

Před implementací je vhodné odpovědět:

- Kolik lidí bude CMS používat?
- Potřebují rozdílné role nebo schvalování?
- Jak často budou projekty publikovány?
- Potřebují plánované publikování?
- Budou upravovat jen projekty, nebo i služby, kontakt a sekci O nás?
- Chtějí editovat formulářová pole, nebo přímo klikat do náhledu stránky?
- Kolik fotografií bude mít průměrný projekt?
- Má být možné fotografie používat ve více projektech?
- Potřebujeme českou i jinou jazykovou variantu?
- Má být klient před publikováním realizace schopen schválit náhled?
- Kdo bude řešit případnou chybu buildu nebo webhooku?
- Jaký je akceptovatelný měsíční rozpočet na CMS a hosting?

Odpovědi pomohou potvrdit CMS, cenový plán i publikační strategii.
