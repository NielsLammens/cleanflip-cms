# SEO-analyse CleanFlip

## Strategische samenvatting

De site is opgebouwd rond afzonderlijke zoekintenties. Iedere primaire dienst heeft één eigen landingspagina. Zo voorkomen we dat meerdere pagina’s op hetzelfde hoofdonderwerp concurreren en krijgen bezoekers vanuit Google meteen een passend antwoord.

De teksten zijn geschreven voor Belgische Nederlandstalige gebruikers. Er zijn bewust geen plaatsnamen, reviews, prijzen, garanties of bedrijfsgegevens verzonnen. Lokale pagina’s worden pas aanbevolen zodra het werkgebied en echte bedrijfsgegevens bekend zijn.

## Zoekintentie en paginamapping

| Pagina | Primaire zoekintentie | Ondersteunende termen |
|---|---|---|
| `index.html` | ontruiming en schoonmaakbedrijf | afvalophaling, woning leeghalen, professionele schoonmaak |
| `diensten.html` | diensten ontruiming en schoonmaak | totaaloplossing, pand leeghalen en reinigen |
| `inboedel-ontruimen.html` | woning ontruimen | huis leegmaken, inboedel leeghalen, appartement ontruimen |
| `afval-ophalen-aan-huis.html` | afval ophalen aan huis | grofvuil ophalen, oude meubels ophalen |
| `vervuilde-woning-reinigen.html` | vervuilde woning reinigen | verwaarloosde woning schoonmaken, woning leeghalen |
| `schoonmaak-verkoop-verhuur.html` | schoonmaak bij verkoop of verhuur | eindschoonmaak huurwoning, schoonmaak sleuteloverdracht |
| `eindschoonmaak-renovatie-nieuwbouw.html` | eindschoonmaak na renovatie | bouwschoonmaak, nieuwbouw schoonmaken, bouwstof verwijderen |
| `gemeenschappelijke-delen-schoonmaak.html` | gemeenschappelijke delen schoonmaak | traphal poetsen, schoonmaak voor syndicus |
| `commerciele-panden-schoonmaak.html` | commerciële schoonmaak | kantoor schoonmaak, winkel schoonmaken |
| `werkwijze.html` | werkwijze ontruiming | prijs woningontruiming, planning en oplevering |
| `waarom-cleanflip.html` | betrouwbaar ontruimingsbedrijf | discreet, transparant, zorgvuldig |
| `faq.html` | vragen over woningontruiming | prijs, sorteren, planning, aanwezigheid |
| `offerte.html` | offerte woningontruiming | prijs afvalophaling, offerte schoonmaak |

## Toegepaste on-page SEO

- Unieke paginatitels en meta descriptions per zoekintentie.
- Eén duidelijke H1 per pagina, met natuurlijke ondersteunende H2- en H3-koppen.
- Uitgebreide, taakgerichte inhoud in plaats van dunne varianten met alleen een andere zoekterm.
- Beschrijvende URL’s zonder parameters of overbodige mappen.
- Zichtbare broodkruimels op alle subpagina’s.
- Contextuele interne links tussen diensten, hoofdmenu, footer en offertepagina.
- Beschrijvende ankerteksten zoals “Woningontruiming” in plaats van uitsluitend “Klik hier”.
- Belgische taalinstelling `nl-BE` en Open Graph-basisgegevens.
- Crawlbare statische HTML; kerninhoud wordt niet via JavaScript geladen.

## Technische SEO

- Responsief ontwerp en dezelfde inhoud op mobiel en desktop.
- Productiebuild met geoptimaliseerde CSS, JavaScript en WebP-heroafbeelding.
- Beschrijvende afbeeldingsnaam en preload van de belangrijkste heroafbeelding.
- `robots.txt` laat crawlers toe.
- `max-image-preview:large` staat op indexeerbare pagina’s.
- Alle pagina’s worden als afzonderlijke HTML-bestanden door Vite gebouwd.
- Formuliervalidatie en navigatie blijven een enhancement; de tekst en links zijn zonder JavaScript beschikbaar.

## Bewuste SEO-keuzes

- Geen `LocalBusiness` structured data zolang adres, telefoon, openingsuren, officieel domein en exact werkgebied ontbreken. Onvolledige of misleidende markup kan meer kwaad dan goed doen.
- Geen review- of ratingmarkup zonder aantoonbare, zichtbare klantreviews.
- Geen `FAQPage`-markup: Google toont FAQ-rich-results tegenwoordig voornamelijk voor bekende overheids- en gezondheidssites. De vragen blijven wel waardevolle, indexeerbare content.
- Nog geen canonicals of XML-sitemap: die vereisen het definitieve publieke domein en moeten exact overeenkomen met de gepubliceerde URL’s.
- Geen kunstmatige plaatsnaampagina’s. Lokale landingspagina’s moeten unieke, echte informatie bevatten over dienstverlening in die regio.

## Nodig vóór publicatie

1. Definitief domein.
2. Officiële bedrijfsnaam, ondernemingsnummer en vestigingsadres.
3. Telefoonnummer, e-mailadres en openingsuren.
4. Exact werkgebied: steden, gemeenten of provincies.
5. Werkelijke certificeringen, verzekeringen of afvalpartners die vermeld mogen worden.
6. Echte projectfoto’s en aantoonbare klantbeoordelingen.

Met deze gegevens kunnen self-referencing canonicals, een definitieve XML-sitemap, correcte Organization/LocalBusiness-markup en lokale content worden toegevoegd.

## Aanpak na lancering

- Verifieer het domein in Google Search Console en dien de sitemap in.
- Maak of optimaliseer het Google Bedrijfsprofiel met identieke NAW-gegevens.
- Meet offerteklikken, formulierstarts en succesvolle inzendingen.
- Analyseer na voldoende data zoekopdrachten, klikken, CTR en posities per pagina.
- Breid pagina’s uit met echte projectvoorbeelden, voor-en-na-foto’s en specifieke vragen uit klantgesprekken.

## Gebruikte richtlijnen

- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- People-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Titel-links: https://developers.google.com/search/docs/appearance/title-link
- Meta descriptions: https://developers.google.com/search/docs/appearance/snippet
- Crawlbare en interne links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Sitemaps: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
