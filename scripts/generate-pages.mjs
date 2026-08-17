import { writeFileSync } from 'node:fs';

const nav = [
  ['diensten.html', 'Diensten', 'diensten'],
  ['werkwijze.html', 'Werkwijze', 'werkwijze'],
  ['waarom-cleanflip.html', 'Waarom wij', 'waarom'],
  ['faq.html', 'Vragen', 'faq']
];

const services = [
  ['inboedel-ontruimen.html', 'Inboedel ontruimen'],
  ['afval-ophalen-aan-huis.html', 'Afval ophalen aan huis'],
  ['vervuilde-woning-reinigen.html', 'Vervuilde woning reinigen'],
  ['schoonmaak-verkoop-verhuur.html', 'Schoonmaak bij verkoop of verhuur'],
  ['eindschoonmaak-renovatie-nieuwbouw.html', 'Eindschoonmaak na renovatie'],
  ['gemeenschappelijke-delen-schoonmaak.html', 'Gemeenschappelijke delen'],
  ['commerciele-panden-schoonmaak.html', 'Commerciële panden']
];

const serviceLinks = services.map(([url, label]) => `<a href="${url}">${label}</a>`).join('');

const formHtml = `
  <form class="quote-form" id="quote-form" novalidate>
    <input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="form-title"><span>Uw aanvraag</span><small>Velden met * zijn verplicht</small></div>
    <div class="field-row">
      <label>Naam *<input name="naam" type="text" autocomplete="name" placeholder="Uw naam" required></label>
      <label>Telefoon *<input name="telefoon" type="tel" autocomplete="tel" placeholder="Uw telefoonnummer" required></label>
    </div>
    <label>E-mail *<input name="email" type="email" autocomplete="email" placeholder="naam@voorbeeld.be" required></label>
    <div class="field-row">
      <label>Dienst *<span class="select-wrap"><select name="dienst" id="service-select" required><option value="">Maak een keuze</option>${services.map(([, label]) => `<option>${label}</option>`).join('')}<option>Andere aanvraag</option></select><span aria-hidden="true">⌄</span></span></label>
      <label>Postcode<input name="postcode" type="text" inputmode="numeric" autocomplete="postal-code" placeholder="Bijv. 1000"></label>
    </div>
    <label>Vertel ons kort wat er nodig is *<textarea name="bericht" rows="5" placeholder="Type pand, aantal ruimtes, bereikbaarheid en gewenste timing…" required></textarea></label>
    <label class="consent"><input name="privacy" type="checkbox" required><span>Ik ga ermee akkoord dat mijn gegevens gebruikt worden om mijn aanvraag te beantwoorden.</span></label>
    <button class="button submit-button" type="submit">Verstuur mijn aanvraag <span aria-hidden="true">→</span></button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>`;

function header(active) {
  return `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html" aria-label="CleanFlip - home"><img src="assets/cleanflip-logo-horizontal.png" alt="CleanFlip" width="370" height="82"></a>
    <button class="menu-toggle" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button>
    <nav class="main-nav" id="primary-nav" aria-label="Hoofdnavigatie">${nav.map(([url,label,key]) => `<a${active === key ? ' class="active-nav"' : ''} href="${url}">${label}</a>`).join('')}<a class="button button-small${active === 'offerte' ? ' active-nav' : ''}" href="offerte.html">Gratis offerte <span aria-hidden="true">→</span></a></nav>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer compact-footer"><div class="container footer-main">
    <div class="footer-brand"><a class="brand brand-light" href="index.html"><img src="assets/cleanflip-logo-stacked.png" alt="CleanFlip — Tweede leven, eerste kwaliteit" width="291" height="260"></a><p>Professionele ontruiming, afvalophaling en schoonmaak. Voor een ruimte die weer klaar is voor wat volgt.</p><address class="footer-contact"><div>CleanFlip · BE1010981609</div><div>Poperingseweg 9, 8900 Ieper</div><div><a href="mailto:contact@cleanflip.be">contact@cleanflip.be</a></div><div><a href="tel:+32472303308">0472 30 33 08</a></div></address></div>
    <div><h3>Diensten</h3><a href="inboedel-ontruimen.html">Woningontruiming</a><a href="afval-ophalen-aan-huis.html">Afvalophaling</a><a href="vervuilde-woning-reinigen.html">Grondige reiniging</a><a href="commerciele-panden-schoonmaak.html">Zakelijke schoonmaak</a></div>
    <div><h3>Praktisch</h3><a href="werkwijze.html">Onze werkwijze</a><a href="waarom-cleanflip.html">Waarom CleanFlip</a><a href="faq.html">Veelgestelde vragen</a><a href="offerte.html">Offerte aanvragen</a></div>
    <div class="footer-cta"><h3>Klaar voor een frisse start?</h3><p>Vertel ons wat er moet gebeuren.</p><a class="button button-cream" href="offerte.html">Vraag een offerte <span aria-hidden="true">→</span></a></div>
  </div><div class="container footer-bottom"><span>© <span data-year></span> CleanFlip</span><span><a href="privacy.html">Privacy</a> · <a href="algemene-voorwaarden.html">Algemene voorwaarden</a></span><a href="#top">Naar boven ↑</a></div></footer>`;
}

function aside(current) {
  return `<aside class="page-aside"><div class="aside-cta"><h2>Een gerichte prijs ontvangen?</h2><p>Omschrijf kort de ruimte, het volume en de gewenste timing. Foto’s helpen om de opdracht nauwkeurig in te schatten.</p><a class="button" href="offerte.html">Gratis offerte <span aria-hidden="true">→</span></a></div><nav class="aside-links" aria-label="Andere diensten"><strong>Andere diensten</strong>${serviceLinks}</nav></aside>`;
}

function page({file, active, title, description, eyebrow, h1, lead, content, asideHtml, cta = true, robots = 'index, follow, max-image-preview:large', extraHead = ''}) {
  const html = `<!DOCTYPE html><html lang="nl-BE"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0d344b">
    <title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="${robots}">
    <meta property="og:type" content="website"><meta property="og:locale" content="nl_BE"><meta property="og:site_name" content="CleanFlip"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
    <link rel="icon" href="assets/cleanflip-icon.png" type="image/png"><link rel="stylesheet" href="./styles.css?direct"><script type="module" src="/script.js"></script>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18337095020"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'AW-18337095020');
    </script>${extraHead}
  </head><body class="inner-page" id="top"><a class="skip-link" href="#main">Ga naar de inhoud</a><div class="call-banner"><a href="tel:+32472303308"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg>Direct hulp nodig? <strong>Bel 0472 30 33 08</strong></a></div>${header(active)}
  <main id="main"><section class="inner-hero"><div class="container"><nav class="breadcrumbs" aria-label="Broodkruimels"><a href="index.html">Home</a><span>›</span>${active === 'diensten' && file !== 'diensten.html' ? '<a href="diensten.html">Diensten</a><span>›</span>' : ''}<span aria-current="page">${eyebrow}</span></nav><p class="eyebrow light"><span></span>${eyebrow}</p><h1>${h1}</h1><p class="lead">${lead}</p></div></section>
  <section class="page-section"><div class="container page-layout"><article class="page-content">${content}</article>${asideHtml ?? aside(eyebrow)}</div></section>
  ${cta ? `<section class="page-cta"><div class="container"><div><h2>Klaar voor een <em>frisse start?</em></h2><p>Ontvang een duidelijke, vrijblijvende prijs voor uw opdracht.</p></div><a class="button" href="offerte.html">Vraag uw offerte <span aria-hidden="true">→</span></a></div></section>` : ''}</main>${footer()}</body></html>`;
  writeFileSync(file, html);
}

page({
  file:'diensten.html', active:'diensten', title:'Diensten voor ontruiming &amp; schoonmaak | CleanFlip',
  description:'Ontdek de diensten van CleanFlip: woningontruiming, afvalophaling en grondige schoonmaak voor woningen, appartementen en commerciële panden.',
  eyebrow:'Onze diensten', h1:'Van ontruiming tot<br><em>nette oplevering.</em>',
  lead:'Eén aanspreekpunt voor leeghalen, ophalen en grondig schoonmaken. Kies de dienst die bij uw pand en situatie past.',
  content:`<h2>Een totaaloplossing voor elke ruimte</h2><p class="intro-text">Soms volstaat een afvalophaling. In andere situaties moet een volledige woning leeg, gereinigd en klaar voor verkoop, verhuur of bewoning worden opgeleverd. CleanFlip stemt mensen, materiaal en planning af op de werkelijke opdracht.</p>
  <div class="service-list">${services.map(([url,label],i)=>`<a href="${url}"><strong>${label}</strong><span>${['Woningen, appartementen, kelders, zolders en garages zorgvuldig leeghalen.','Grofvuil, oude meubels en niet-gevaarlijk afval op afspraak laten ophalen.','Discreet leeghalen en diepgaand schoonmaken van zwaar vervuilde ruimtes.','Een leeg pand fris en toonbaar maken voor overdracht, verkoop of nieuwe huurders.','Bouwstof, stickers en werksporen verwijderen voor een gebruiksklare oplevering.','Inkomhallen, trappen, liften en gangen periodiek laten onderhouden.','Professionele schoonmaak voor winkels, kantoren en praktijkruimtes.'][i]}</span><i>Bekijk deze dienst →</i></a>`).join('')}</div>
  <h2>Welke combinatie hebt u nodig?</h2><p>Ontruiming en schoonmaak worden vaak gecombineerd, maar dat hoeft niet. In de aanvraag kunt u aangeven wat moet blijven, wat weg mag en hoe de ruimte moet worden opgeleverd. Zo betaalt u voor de werkzaamheden die echt nodig zijn.</p>
  <div class="content-cards"><div class="content-card"><h3>Eenmalige opdracht</h3><p>Voor verhuizing, verkoop, nalatenschap, renovatie of een specifieke afvalophaling.</p></div><div class="content-card"><h3>Periodiek onderhoud</h3><p>Voor gemeenschappelijke delen, kantoren, winkels en andere professioneel gebruikte ruimtes.</p></div></div>`
});

page({
  file:'werkwijze.html', active:'werkwijze', title:'Werkwijze voor ontruiming en schoonmaak | CleanFlip',
  description:'Zo werkt CleanFlip: van eerste inschatting en transparante offerte tot ontruiming, schoonmaak en nette oplevering van uw pand.',
  eyebrow:'Onze werkwijze', h1:'Duidelijke afspraken.<br><em>Netjes uitgevoerd.</em>',
  lead:'U weet vooraf wat er gebeurt, hoeveel tijd we voorzien en welke werkzaamheden in de prijs zijn opgenomen.',
  content:`<h2>Van aanvraag tot oplevering</h2><p class="intro-text">Een goede uitvoering begint met een juiste inschatting. Daarom vragen we naar het type pand, de bereikbaarheid, het volume, de gewenste schoonmaak en de timing.</p>
  <h3>1. U beschrijft de opdracht</h3><p>Vertel ons welke ruimtes het betreft en wat moet blijven of verdwijnen. Foto’s van de ruimtes, trappen, lift en toegang helpen om het benodigde team en materiaal in te schatten.</p>
  <h3>2. U ontvangt een duidelijk voorstel</h3><p>De offerte beschrijft de afgesproken werkzaamheden en prijs. Wanneer een plaatsbezoek nodig is om verantwoord te kunnen ramen, spreken we dat eerst met u af.</p>
  <h3>3. We plannen de uitvoering</h3><p>Na uw akkoord leggen we een uitvoeringsmoment vast. U ontvangt duidelijke afspraken over toegang, sleuteloverdracht en eventuele voorbereiding.</p>
  <h3>4. We ontruimen en/of reinigen</h3><p>Het team werkt systematisch per ruimte. Materialen worden waar mogelijk gescheiden en de afgesproken oppervlakken worden gereinigd.</p>
  <h3>5. We leveren volgens afspraak op</h3><p>Na afloop controleren we de uitgevoerde werkzaamheden. Zo is de ruimte klaar voor verkoop, verhuur, renovatie, gebruik of de volgende fase.</p>
  <h2>Wat bepaalt de prijs?</h2><ul><li>De hoeveelheid inboedel of afval</li><li>Het aantal ruimtes en de totale oppervlakte</li><li>Verdieping, lift, parkeerafstand en bereikbaarheid</li><li>De aard en intensiteit van de vervuiling</li><li>De gewenste schoonmaak en opleveringsgraad</li><li>Timing en eventuele tijdsdruk</li></ul>`
});

page({
  file:'waarom-cleanflip.html', active:'waarom', title:'Waarom CleanFlip voor ontruiming en schoonmaak?',
  description:'Ontdek de aanpak van CleanFlip: discreet, transparant en zorgvuldig bij woningontruiming, afvalophaling en professionele schoonmaak.',
  eyebrow:'Waarom CleanFlip', h1:'Tweede leven.<br><em>Eerste kwaliteit.</em>',
  lead:'We combineren een praktische aanpak met respect voor de ruimte, de spullen en de mensen achter iedere opdracht.',
  content:`<h2>Meer dan spullen verplaatsen</h2><p class="intro-text">Een woning leeghalen kan praktisch, emotioneel of tijdsgevoelig zijn. Een vervuilde ruimte vraagt bovendien om discretie. Daarom werken we zonder oordeel, met heldere afspraken en aandacht voor wat voor de klant belangrijk is.</p>
  <div class="content-cards"><div class="content-card"><h3>Discreet</h3><p>We behandelen elke situatie professioneel en respecteren uw privacy.</p></div><div class="content-card"><h3>Transparant</h3><p>U krijgt vooraf duidelijkheid over scope, planning en prijs.</p></div><div class="content-card"><h3>Zorgvuldig</h3><p>Wat moet blijven, wordt vooraf benoemd en met aandacht behandeld.</p></div><div class="content-card"><h3>Praktisch</h3><p>Eén aanspreekpunt coördineert ontruiming, ophaling en schoonmaak.</p></div></div>
  <h2>Voor particulieren en professionals</h2><p>CleanFlip ondersteunt particulieren bij een verhuizing, nalatenschap, verkoop of moeilijke woonsituatie. Ook vastgoedprofessionals, verhuurders, syndici en bedrijven kunnen rekenen op een duidelijke planning en verzorgde oplevering.</p>
  <h2>Een tweede leven waar mogelijk</h2><p>Niet alles wat uit een woning komt, is automatisch afval. Waar de opdracht en toestand van de materialen dat toelaten, houden we rekening met hergebruik en scheiding van materiaalstromen. Niet-herbruikbaar materiaal wordt correct afgevoerd.</p>`
});

page({
  file:'faq.html', active:'faq', title:'Veelgestelde vragen over ontruiming | CleanFlip',
  description:'Antwoorden op vragen over woningontruiming, afvalophaling, vervuilde woningen, schoonmaak, planning, bereikbaarheid en prijs.',
  eyebrow:'Veelgestelde vragen', h1:'Een duidelijk antwoord<br><em>op uw praktische vragen.</em>',
  lead:'Iedere ruimte is anders. Hieronder vindt u antwoorden op de vragen die bij ontruiming en schoonmaak het vaakst terugkomen.',
  content:`<h2>Ontruiming en afvalophaling</h2><div class="faq-list accordion">
  <details open><summary>Moet ik vooraf alles sorteren?<span></span></summary><p>Nee. Benoem wel duidelijk welke spullen moeten blijven. Voor het overige kan sortering onderdeel van de afgesproken opdracht zijn.</p></details>
  <details><summary>Kunnen jullie alleen grofvuil ophalen?<span></span></summary><p>Ja. U kunt een losse ophaling aanvragen voor oude meubels, inboedel en ander niet-gevaarlijk afval.</p></details>
  <details><summary>Moet ik tijdens de werkzaamheden aanwezig zijn?<span></span></summary><p>Dat is meestal niet nodig wanneer toegang, sleuteloverdracht en de opdracht vooraf duidelijk zijn afgesproken.</p></details>
  <details><summary>Wat gebeurt er met bruikbare spullen?<span></span></summary><p>Geef vooraf aan wat u zelf wilt bewaren of wegschenken. Waar mogelijk houden we rekening met hergebruik en materiaalscheiding.</p></details></div>
  <h2>Schoonmaak en oplevering</h2><div class="faq-list accordion">
  <details><summary>Reinigen jullie ook sterk vervuilde woningen?<span></span></summary><p>Ja, na een correcte inschatting van de vervuiling en de nodige veiligheidsmaatregelen. Beschrijf de situatie eerlijk en stuur indien mogelijk foto's.</p></details>
  <details><summary>Wat houdt een eindschoonmaak na renovatie in?<span></span></summary><p>De exacte scope wordt afgesproken. Vaak gaat het om het verwijderen van bouwstof, stickers, werksporen en vervuiling op vloeren, sanitair, keuken en andere bereikbare oppervlakken.</p></details>
  <details><summary>Werken jullie voor syndici en bedrijven?<span></span></summary><p>Ja. Zowel eenmalige opdrachten als periodiek onderhoud van gemeenschappelijke delen en commerciële ruimtes zijn mogelijk.</p></details></div>
  <h2>Prijs en planning</h2><div class="faq-list accordion">
  <details><summary>Hoe wordt de prijs berekend?<span></span></summary><p>Volume, oppervlakte, bereikbaarheid, vervuilingsgraad, opleveringsniveau en timing bepalen samen de prijs.</p></details>
  <details><summary>Zijn foto’s voldoende voor een offerte?<span></span></summary><p>Bij overzichtelijke opdrachten vaak wel. Voor omvangrijke of bijzondere situaties kan een plaatsbezoek nodig zijn.</p></details>
  <details><summary>Hoe snel kunnen jullie starten?<span></span></summary><p>Dat hangt af van de omvang en actuele planning. Vermeld uw gewenste datum in de aanvraag, dan zoeken we een realistische oplossing.</p></details></div>`
});

page({
  file:'offerte.html', active:'offerte', title:'Vrijblijvende offerte voor ontruiming | CleanFlip',
  description:'Vraag een vrijblijvende offerte aan voor woningontruiming, afvalophaling of professionele schoonmaak. Beschrijf uw opdracht aan CleanFlip.',
  eyebrow:'Offerte aanvragen', h1:'Vertel ons wat er<br><em>moet gebeuren.</em>',
  lead:'Met een korte omschrijving, postcode en enkele foto’s kunnen we uw opdracht sneller en nauwkeuriger inschatten.',
  asideHtml:`<aside class="page-aside"><div class="aside-cta"><h2>Wat helpt bij de inschatting?</h2><ul><li>Type pand en aantal ruimtes</li><li>Hoeveelheid spullen of afval</li><li>Verdieping, lift en parkeerafstand</li><li>Gewenste schoonmaak</li><li>Voorkeursdatum of deadline</li></ul></div><nav class="aside-links" aria-label="Diensten"><strong>Onze diensten</strong>${serviceLinks}</nav></aside>`,
  content:`<h2>Vraag uw gerichte prijs aan</h2><p class="intro-text">Uw aanvraag is vrijblijvend. Voeg nog geen gevoelige persoonsgegevens toe aan de omschrijving. We nemen contact op om ontbrekende details of een eventueel plaatsbezoek te bespreken.</p>${formHtml}`,
  cta:false
});

page({
  file:'bedankt.html', active:'offerte', title:'Bedankt voor uw aanvraag | CleanFlip',
  description:'Uw offerteaanvraag is goed ontvangen. CleanFlip neemt zo snel mogelijk contact met u op.',
  robots:'noindex, follow',
  extraHead:`
    <!-- Event snippet for Leadformulier indienen conversion page -->
    <script>
      gtag('event', 'conversion', {
          'send_to': 'AW-18337095020/MDk5CIy2z9McEOy656dE',
          'value': 1.0,
          'currency': 'EUR'
      });
    </script>`,
  eyebrow:'Aanvraag verstuurd', h1:'Bedankt! Uw aanvraag<br><em>is goed ontvangen.</em>',
  lead:'We bekijken uw omschrijving en nemen zo snel mogelijk contact met u op om de opdracht en de volgende stappen te bespreken.',
  asideHtml:`<aside class="page-aside"><div class="aside-cta"><h2>Intussen verder lezen?</h2><p>Ontdek hoe we een opdracht aanpakken en wat u van ons mag verwachten.</p><a class="button" href="werkwijze.html">Onze werkwijze <span aria-hidden="true">→</span></a></div><nav class="aside-links" aria-label="Onze diensten"><strong>Onze diensten</strong>${serviceLinks}</nav></aside>`,
  content:`<h2>Wat gebeurt er nu?</h2><p class="intro-text">Uw aanvraag is verstuurd en komt rechtstreeks bij ons team terecht. U hoeft verder niets te doen.</p>
  <h3>1. We bekijken uw aanvraag</h3><p>We lezen uw omschrijving en schatten in wat er nodig is aan mensen, materiaal en tijd.</p>
  <h3>2. We nemen contact met u op</h3><p>U hoort van ons via telefoon of e-mail. Waar nodig stellen we enkele aanvullende vragen of plannen we een plaatsbezoek in.</p>
  <h3>3. U ontvangt een duidelijk voorstel</h3><p>U krijgt een vrijblijvende offerte met de afgesproken werkzaamheden en prijs. Pas na uw akkoord plannen we de uitvoering in.</p>
  <h2>Nog iets vergeten te vermelden?</h2><p>Geen probleem. Vermeld het gewoon wanneer we contact opnemen, of stuur een nieuwe aanvraag met de aanvulling via de <a href="offerte.html">offertepagina</a>.</p>
  <p><a class="button" href="index.html">Terug naar de homepagina <span aria-hidden="true">→</span></a></p>`,
  cta:false
});

const detailPages = [
  {
    file:'inboedel-ontruimen.html', title:'Woning ontruimen en inboedel leeghalen | CleanFlip', description:'Woning of appartement laten ontruimen? CleanFlip haalt inboedel leeg, sorteert volgens afspraak en levert de ruimte netjes op.', eyebrow:'Inboedel ontruimen', h1:'Uw woning professioneel<br><em>laten leegmaken.</em>', lead:'Van enkele kamers tot een volledige woning, kelder, zolder of garage: we organiseren de ontruiming overzichtelijk en respectvol.',
    content:`<h2>Een woning ontruimen zonder extra zorgen</h2><p class="intro-text">Een huis leegmaken vraagt tijd, mankracht, vervoer en duidelijke beslissingen. CleanFlip neemt de praktische uitvoering over bij verhuizing, verkoop, nalatenschap, stopzetting van huur of een andere verandering.</p><h2>Wat kan de ontruiming omvatten?</h2><ul><li>Meubels, dozen en losse inboedel verwijderen</li><li>Kelders, zolders, garages en bergruimtes leeghalen</li><li>Spullen die moeten blijven vooraf apart houden</li><li>Materialen en afval volgens afspraak sorteren</li><li>Niet-herbruikbare goederen correct afvoeren</li><li>Aansluitend bezemschoon of grondig schoon opleveren</li></ul><h2>Voor welke situaties?</h2><div class="content-cards"><div class="content-card"><h3>Verkoop of verhuur</h3><p>Een leeg en verzorgd pand kan sneller worden gefotografeerd, bezocht en overgedragen.</p></div><div class="content-card"><h3>Nalatenschap</h3><p>Een respectvolle uitvoering met duidelijke afspraken over persoonlijke bezittingen.</p></div><div class="content-card"><h3>Verhuizing</h3><p>Achtergebleven meubels en spullen laten verwijderen vóór de sleuteloverdracht.</p></div><div class="content-card"><h3>Verwaarlozing</h3><p>Ontruiming combineren met een diepgaande reiniging van de woning.</p></div></div><h2>Hoe bereidt u de woning voor?</h2><p>Duid aan wat zeker moet blijven en zorg dat we toegang hebben tot alle afgesproken ruimtes. Meld vooraf bijzonder zwaar materiaal, beperkte toegang of afval dat mogelijk gevaarlijk is. Zo kunnen we veilig en zonder onverwachte vertraging werken.</p>`
  },
  {
    file:'afval-ophalen-aan-huis.html', title:'Afval en grofvuil ophalen aan huis | CleanFlip', description:'Grofvuil, oude meubels of afval laten ophalen aan huis? CleanFlip plant een gerichte ophaling en voert niet-gevaarlijk materiaal correct af.', eyebrow:'Afval ophalen aan huis', h1:'Grofvuil ophalen,<br><em>zonder gesleur.</em>', lead:'U hoeft geen geschikt voertuig te regelen of zware meubels zelf te verplaatsen. We spreken af wat wordt opgehaald en wanneer.',
    content:`<h2>Afval en oude meubels laten ophalen</h2><p class="intro-text">Na een verhuis, renovatie of grote opruiming blijven vaak spullen over die niet in de gewone afvalophaling passen. CleanFlip haalt afgesproken niet-gevaarlijk afval en grofvuil aan huis op.</p><h2>Wat kunnen we meenemen?</h2><ul><li>Oude meubels en losse huisraad</li><li>Dozen, verpakkingsmateriaal en opruimafval</li><li>Grofvuil uit kelder, zolder of garage</li><li>Restmateriaal na een kleine opruiming</li><li>Meerdere materiaalstromen wanneer vooraf gemeld</li></ul><h2>Wat moet u vooraf melden?</h2><p>Stuur foto’s en een indicatie van het volume. Vermeld zware objecten, verdieping, lift, smalle trappen en afstand tot de parkeerplaats. Gevaarlijke stoffen, asbesthoudend materiaal en niet-gemeld risicohoudend afval vallen niet automatisch binnen een standaardophaling.</p><h2>Losse ophaling of volledige ontruiming?</h2><p>Staat alles klaar en gaat het om een beperkt volume, dan kan een losse ophaling volstaan. Moeten meerdere ruimtes worden leeggemaakt, spullen worden gesorteerd of aansluitend gereinigd, dan is een volledige ontruiming meestal efficiënter.</p>`
  },
  {
    file:'vervuilde-woning-reinigen.html', title:'Vervuilde woning reinigen en leeghalen | CleanFlip', description:'Sterk vervuilde of verwaarloosde woning laten leeghalen en schoonmaken? CleanFlip werkt discreet, zorgvuldig en volgens een gerichte aanpak.', eyebrow:'Vervuilde woning reinigen', h1:'Een vervuilde woning<br><em>weer hanteerbaar maken.</em>', lead:'We benaderen verwaarloosde en sterk vervuilde woningen zonder oordeel, met discretie en een plan dat bij de werkelijke situatie past.',
    content:`<h2>Discreet schoonmaken bij ernstige vervuiling</h2><p class="intro-text">Langdurige verwaarlozing, overmatige inboedel of een moeilijke persoonlijke situatie kan leiden tot een woning die niet meer normaal bruikbaar is. Een eerlijke voorafgaande inschatting is nodig om veilig en grondig te werken.</p><h2>Een aanpak per fase</h2><ul><li>Situatie beoordelen aan de hand van informatie en foto’s</li><li>Bepalen wat moet blijven, verwijderen of apart behandelen</li><li>Overmatige inboedel en afval systematisch verwijderen</li><li>Bereikbare oppervlakken en ruimtes grondig reinigen</li><li>Aandacht voor sanitair, keuken, vloeren en contactpunten</li><li>Resultaat controleren en volgens afgesproken niveau opleveren</li></ul><h2>Waarom volledige informatie belangrijk is</h2><p>Meld vooraf schimmel, naalden, uitwerpselen, ongedierte, lichaamsvloeistoffen, chemische producten of andere mogelijke risico’s. Niet elke situatie kan als gewone schoonmaak worden behandeld. De juiste informatie bepaalt welke middelen, bescherming en gespecialiseerde ondersteuning nodig zijn.</p><h2>Respect voor bewoners en omgeving</h2><p>We communiceren praktisch en behandelen de opdracht vertrouwelijk. Ook in appartementsgebouwen houden we rekening met gemeenschappelijke delen, buren en een beheerder of syndicus.</p>`
  },
  {
    file:'schoonmaak-verkoop-verhuur.html', title:'Schoonmaak bij verkoop of verhuur | CleanFlip', description:'Woning laten schoonmaken voor verkoop, verhuur of plaatsbeschrijving? CleanFlip zorgt voor een frisse en verzorgde oplevering.', eyebrow:'Schoonmaak verkoop &amp; verhuur', h1:'Een frisse woning voor<br><em>de volgende bewoner.</em>', lead:'Na verhuis of ontruiming maken we de lege woning verzorgd en toonbaar voor foto’s, bezoeken, plaatsbeschrijving of sleuteloverdracht.',
    content:`<h2>Schoonmaak vóór verkoop of nieuwe verhuur</h2><p class="intro-text">In een lege woning vallen stof, vet, kalk en gebruikssporen extra op. Een gerichte eindschoonmaak zorgt voor een betere eerste indruk en voorkomt last-minutewerk voor verkoper, verhuurder of vastgoedprofessional.</p><h2>Wat kan worden opgenomen?</h2><ul><li>Stof verwijderen op bereikbare oppervlakken</li><li>Keukenfronten, werkblad en toestellen aan de buitenzijde reinigen</li><li>Sanitair ontkalken en schoonmaken</li><li>Vloeren stofzuigen en reinigen volgens materiaal</li><li>Deuren, plinten, schakelaars en contactpunten afnemen</li><li>Binnenzijde van lege kasten wanneer afgesproken</li><li>Ramen en raamkaders wanneer opgenomen in de offerte</li></ul><h2>Combineer ontruiming en schoonmaak</h2><p>Staat er nog inboedel of afval in het pand, dan kunnen beide werkzaamheden in één planning worden samengebracht. Dat beperkt overdrachtsmomenten en maakt de oplevering overzichtelijker.</p><h2>Voor wie?</h2><p>Particuliere verkopers en huurders, verhuurders, vastgoedkantoren en beheerders kunnen een eenmalige schoonmaak aanvragen. Vermeld uw datum voor fotografie, bezoek of sleuteloverdracht zodat de planning daarop kan worden afgestemd.</p>`
  },
  {
    file:'eindschoonmaak-renovatie-nieuwbouw.html', title:'Eindschoonmaak na renovatie of nieuwbouw | CleanFlip', description:'Bouwschoonmaak nodig na renovatie of nieuwbouw? CleanFlip verwijdert fijnstof en werksporen voor een gebruiksklare oplevering.', eyebrow:'Eindschoonmaak na werken', h1:'Van bouwstof naar<br><em>gebruiksklare ruimte.</em>', lead:'Na nieuwbouw of renovatie verwijderen we fijnstof, stickers en afgesproken werksporen zodat de ruimte klaar is voor inrichting of gebruik.',
    content:`<h2>Waarom gewone schoonmaak niet volstaat</h2><p class="intro-text">Bouwstof verspreidt zich tot in hoeken, kasten, raamprofielen en technische details. Een eindschoonmaak na renovatie of nieuwbouw werkt daarom systematisch van hoog naar laag en per ruimte.</p><h2>Mogelijke werkzaamheden</h2><ul><li>Los en fijn bouwstof verwijderen</li><li>Vloeren reinigen volgens het aanwezige materiaal</li><li>Sanitair, keuken en vaste inrichting schoonmaken</li><li>Stickers en lichte lijmresten verwijderen waar veilig mogelijk</li><li>Ramen, kaders en binnenschrijnwerk volgens afspraak reinigen</li><li>Contactpunten, plinten en deuren stofvrij maken</li></ul><h2>Voorwaarden voor een efficiënte eindschoonmaak</h2><p>De bouwwerken moeten beëindigd zijn en vakmensen moeten hun eigen grof bouwafval en materiaal hebben verwijderd. Elektriciteit, water en veilige toegang moeten beschikbaar zijn. Meld gevoelige materialen of oppervlakken die een specifieke behandeling vereisen.</p><h2>Opleveringsniveau vooraf bepalen</h2><p>‘Bouwschoon’, ‘instapklaar’ en ‘gebruiksklaar’ kunnen verschillend worden geïnterpreteerd. Daarom leggen we vooraf vast welke ruimtes en onderdelen worden behandeld. Dat maakt de offerte controleerbaar en voorkomt onduidelijkheid.</p>`
  },
  {
    file:'gemeenschappelijke-delen-schoonmaak.html', title:'Schoonmaak gemeenschappelijke delen | CleanFlip', description:'Gemeenschappelijke delen van appartementen laten schoonmaken? CleanFlip onderhoudt inkomhallen, trappen, liften en gangen.', eyebrow:'Gemeenschappelijke delen', h1:'Een verzorgde inkom,<br><em>elke keer opnieuw.</em>', lead:'Periodieke schoonmaak van appartementsgebouwen voor syndici, verenigingen van mede-eigenaars en verhuurders.',
    content:`<h2>Schoonmaak van appartementsgebouwen</h2><p class="intro-text">De inkomhal, trappen en lift bepalen dagelijks de eerste indruk van een gebouw. Een vast onderhoudsplan helpt vuil beheersen en houdt gedeelde ruimtes aangenaam voor bewoners en bezoekers.</p><h2>Ruimtes en werkzaamheden</h2><ul><li>Inkomhal, gangen en trappen stofzuigen of vegen</li><li>Vloeren reinigen volgens materiaal en gebruik</li><li>Leuningen, deurklinken en contactpunten afnemen</li><li>Liftinterieur en bereikbare spiegeloppervlakken reinigen</li><li>Spinnenwebben en zichtbaar stof verwijderen</li><li>Afgesproken glas- en deurpartijen onderhouden</li><li>Periodieke extra taken volgens onderhoudsplan</li></ul><h2>Een schema op maat van het gebouw</h2><p>Frequentie hangt af van het aantal bewoners, seizoen, vloermateriaal, aanwezigheid van lift en intensiteit van gebruik. We leggen taken en frequentie vast, zodat syndicus en bewoners weten wat ze mogen verwachten.</p><h2>Eenmalige opfrissing</h2><p>Ook zonder periodiek contract kan een intensieve schoonmaak nuttig zijn, bijvoorbeeld na schilderwerken, een verhuis, waterinsijpeling of achterstallig onderhoud.</p>`
  },
  {
    file:'commerciele-panden-schoonmaak.html', title:'Schoonmaak commerciële panden | CleanFlip', description:'Professionele schoonmaak voor winkels, kantoren en praktijkruimtes. CleanFlip biedt eenmalige en periodieke schoonmaak op maat.', eyebrow:'Commerciële panden', h1:'Een professionele ruimte<br><em>die verzorgd aanvoelt.</em>', lead:'Voor winkels, kantoren, praktijkruimtes en andere bedrijfspanden maken we duidelijke afspraken over taken, frequentie en timing.',
    content:`<h2>Schoonmaak afgestemd op uw bedrijfsruimte</h2><p class="intro-text">Een winkel heeft andere piekmomenten dan een kantoor of praktijk. Daarom begint zakelijke schoonmaak met een inventaris van ruimtes, vloerafwerking, sanitaire voorzieningen, contactpunten en gewenste frequentie.</p><h2>Mogelijke toepassingen</h2><ul><li>Eenmalige opfrissing vóór opening of ingebruikname</li><li>Eindschoonmaak na inrichting of renovatie</li><li>Periodiek onderhoud van kantoren en circulatieruimtes</li><li>Schoonmaak van winkels en ontvangstruimtes</li><li>Onderhoud van sanitair en personeelsruimtes</li><li>Gerichte schoonmaak bij verhuis of einde huur</li></ul><h2>Duidelijke werkafspraken</h2><p>We leggen vast welke zones worden behandeld, welke taken periodiek terugkomen en wanneer de werkzaamheden kunnen plaatsvinden. Geef vooraf toegangsinstructies, alarmprocedures, gevoelige zones en sectorspecifieke vereisten door.</p><h2>Van eenmalig naar periodiek</h2><p>U kunt starten met een eenmalige opdracht. Wanneer terugkerend onderhoud nodig blijkt, kan daarna een passend schoonmaakschema worden besproken.</p>`
  }
];

for (const detail of detailPages) page({ ...detail, active:'diensten' });

const legalAside = `<aside class="page-aside"><div class="aside-cta"><h2>Vragen over dit document?</h2><p>Neem gerust contact met ons op via e-mail of telefoon. We helpen u graag verder.</p><a class="button" href="mailto:contact@cleanflip.be">contact@cleanflip.be</a></div><nav class="aside-links" aria-label="Juridische informatie"><strong>Juridische informatie</strong><a href="privacy.html">Privacyverklaring</a><a href="algemene-voorwaarden.html">Algemene voorwaarden</a></nav></aside>`;

page({
  file:'privacy.html', active:'', title:'Privacyverklaring | CleanFlip',
  description:'Lees hoe CleanFlip omgaat met uw persoonsgegevens: welke gegevens we verzamelen, waarom, hoe lang we ze bewaren en welke rechten u heeft.',
  robots:'noindex, follow',
  eyebrow:'Privacyverklaring', h1:'Hoe wij omgaan met<br><em>uw gegevens.</em>',
  lead:'CleanFlip verwerkt uw persoonsgegevens zorgvuldig, vertrouwelijk en in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG/GDPR).',
  asideHtml:legalAside, cta:false,
  content:`<h2>1. Wie is verantwoordelijk voor uw gegevens?</h2><p class="intro-text">CleanFlip, met ondernemingsnummer BE1010981609 en zetel te Poperingseweg 9, 8900 Ieper, is de verwerkingsverantwoordelijke voor de persoonsgegevens die via deze website worden verzameld. U bereikt ons via <a href="mailto:contact@cleanflip.be">contact@cleanflip.be</a> of <a href="tel:+32472303308">0472 30 33 08</a>.</p>
  <h2>2. Welke gegevens verzamelen we?</h2><ul><li><strong>Gegevens die u zelf doorgeeft</strong> via het offerteformulier, e-mail of telefoon: naam, telefoonnummer, e-mailadres, postcode en de omschrijving van uw aanvraag, eventueel aangevuld met foto's of adresgegevens van het pand.</li><li><strong>Technische gegevens</strong> die bij een websitebezoek automatisch worden verwerkt, zoals IP-adres, browsertype en paginabezoeken, onder meer via cookies van Google (zie punt 6).</li></ul>
  <h2>3. Waarvoor gebruiken we uw gegevens?</h2><ul><li>Het beantwoorden van uw aanvraag en het opmaken van een offerte (noodzakelijk om op uw verzoek stappen te zetten vóór een overeenkomst).</li><li>De uitvoering en opvolging van de overeengekomen opdracht, inclusief klantenadministratie en facturatie (uitvoering van de overeenkomst en wettelijke verplichtingen).</li><li>Het meten en verbeteren van de werking van onze website en advertenties (gerechtvaardigd belang of uw toestemming).</li></ul><p>We gebruiken uw gegevens niet voor andere doeleinden en verkopen ze nooit aan derden.</p>
  <h2>4. Met wie delen we uw gegevens?</h2><p>Uw gegevens worden enkel gedeeld met dienstverleners die nodig zijn voor de werking van de website en onze administratie, zoals de verwerker van het contactformulier (Web3Forms), onze hostingpartij en Google (advertentie- en meetdiensten). Met deze partijen gelden passende afspraken over gegevensbescherming. Daarbuiten geven we uw gegevens alleen door wanneer een wettelijke verplichting dat vereist.</p>
  <h2>5. Hoe lang bewaren we uw gegevens?</h2><p>Aanvragen die niet tot een opdracht leiden, bewaren we maximaal 2 jaar na het laatste contact. Gegevens die deel uitmaken van onze boekhouding (offertes, facturen) bewaren we volgens de wettelijke bewaartermijn van 7 jaar.</p>
  <h2>6. Cookies</h2><p>Deze website gebruikt cookies van Google (Google Ads/Google tag) om het gebruik van de website en de doeltreffendheid van advertenties te meten. U kunt cookies steeds weigeren of verwijderen via de instellingen van uw browser. Meer informatie over hoe Google gegevens verwerkt vindt u in het privacybeleid van Google.</p>
  <h2>7. Uw rechten</h2><p>U heeft het recht op inzage, verbetering, verwijdering en overdraagbaarheid van uw persoonsgegevens, evenals het recht om de verwerking te beperken of er bezwaar tegen te maken. Waar de verwerking op toestemming berust, kunt u die toestemming op elk moment intrekken. Stuur hiervoor een e-mail naar <a href="mailto:contact@cleanflip.be">contact@cleanflip.be</a>; we reageren binnen 30 dagen.</p><p>Bent u niet tevreden over hoe wij met uw gegevens omgaan, dan kunt u een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel (www.gegevensbeschermingsautoriteit.be).</p>
  <h2>8. Wijzigingen</h2><p>We kunnen deze privacyverklaring aanpassen wanneer onze werking of de wetgeving dat vraagt. De meest recente versie staat steeds op deze pagina. Laatste update: juli 2026.</p>`
});

page({
  file:'algemene-voorwaarden.html', active:'', title:'Algemene voorwaarden | CleanFlip',
  description:'De algemene voorwaarden van CleanFlip voor ontruiming, afvalophaling en schoonmaak: offertes, uitvoering, betaling, annulering en aansprakelijkheid.',
  robots:'noindex, follow',
  eyebrow:'Algemene voorwaarden', h1:'Duidelijke afspraken,<br><em>voor elke opdracht.</em>',
  lead:'Deze voorwaarden zijn van toepassing op alle offertes en opdrachten van CleanFlip, tenzij schriftelijk anders overeengekomen.',
  asideHtml:legalAside, cta:false,
  content:`<h2>1. Identiteit van de onderneming</h2><p class="intro-text">CleanFlip, ondernemingsnummer BE1010981609, Poperingseweg 9, 8900 Ieper. Bereikbaar via <a href="mailto:contact@cleanflip.be">contact@cleanflip.be</a> en <a href="tel:+32472303308">0472 30 33 08</a>.</p>
  <h2>2. Toepassingsgebied</h2><p>Deze algemene voorwaarden gelden voor alle offertes, overeenkomsten en opdrachten met betrekking tot ontruiming, afvalophaling en schoonmaak. Door een offerte te aanvaarden of een opdracht te bevestigen, verklaart de klant deze voorwaarden te kennen en te aanvaarden. Afwijkingen zijn enkel geldig indien ze schriftelijk zijn overeengekomen.</p>
  <h2>3. Offertes en prijzen</h2><p>Offertes zijn vrijblijvend en 30 dagen geldig, tenzij anders vermeld. Ze worden opgemaakt op basis van de informatie, foto's en omschrijving die de klant verstrekt. Wijkt de werkelijke situatie af van wat werd meegedeeld (bijvoorbeeld meer volume, beperkte toegang of niet-gemelde vervuiling of risico's), dan kan de prijs of planning in overleg worden aangepast. Alle prijzen zijn inclusief btw, tenzij anders vermeld.</p>
  <h2>4. Uitvoering van de opdracht</h2><p>CleanFlip voert de opdracht zorgvuldig en vakkundig uit volgens de gemaakte afspraken. De klant zorgt ervoor dat het pand op het afgesproken moment toegankelijk is en dat, waar nodig, water en elektriciteit beschikbaar zijn. Spullen die moeten blijven, worden vooraf duidelijk aangeduid door de klant.</p>
  <h2>5. Verplichtingen van de klant</h2><ul><li>Correcte en volledige informatie verstrekken over de aard en omvang van de opdracht.</li><li>Gevaarlijke stoffen, asbestverdacht materiaal, ongedierte of andere risico's vooraf melden. Deze vallen niet automatisch binnen een standaardopdracht.</li><li>Waardevolle of persoonlijke spullen die niet verwijderd mogen worden, vooraf aanduiden of zelf in veiligheid brengen.</li></ul>
  <h2>6. Betaling</h2><p>Facturen zijn betaalbaar binnen 14 dagen na factuurdatum, tenzij anders overeengekomen. Bij laattijdige betaling zijn van rechtswege en na ingebrekestelling verwijlinteresten en een forfaitaire schadevergoeding verschuldigd overeenkomstig de wettelijke bepalingen.</p>
  <h2>7. Annulering en verplaatsing</h2><p>Een geplande opdracht kan tot 48 uur vóór aanvang kosteloos worden geannuleerd of verplaatst. Bij latere annulering kunnen reeds gemaakte kosten en gereserveerde capaciteit worden aangerekend. Voor consumenten die op afstand een overeenkomst sluiten, geldt het wettelijke herroepingsrecht van 14 dagen, behalve wanneer de uitvoering met uitdrukkelijk akkoord van de consument reeds vóór het einde van die termijn is gestart.</p>
  <h2>8. Aansprakelijkheid</h2><p>CleanFlip is verzekerd voor schade veroorzaakt tijdens de uitvoering van de opdracht. De aansprakelijkheid is beperkt tot directe schade die aantoonbaar door de uitvoering is veroorzaakt en tot maximaal het bedrag van de betreffende opdracht. CleanFlip is niet aansprakelijk voor schade die voortvloeit uit onjuiste of onvolledige informatie van de klant, verborgen gebreken van het pand of niet-gemelde risico's.</p>
  <h2>9. Klachten</h2><p>Klachten over de uitvoering moeten binnen 7 dagen na oplevering schriftelijk worden gemeld via <a href="mailto:contact@cleanflip.be">contact@cleanflip.be</a>, met een duidelijke omschrijving en waar mogelijk foto's. We zoeken steeds eerst samen naar een passende oplossing.</p>
  <h2>10. Toepasselijk recht en bevoegde rechtbank</h2><p>Op alle overeenkomsten is het Belgische recht van toepassing. Geschillen behoren tot de bevoegdheid van de rechtbanken van het gerechtelijk arrondissement West-Vlaanderen, onverminderd de wettelijke regels die voor consumenten gelden.</p>
  <h2>11. Wijzigingen</h2><p>CleanFlip kan deze voorwaarden aanpassen. Voor lopende opdrachten blijven de voorwaarden gelden die van kracht waren bij de bevestiging van de opdracht. Laatste update: juli 2026.</p>`
});
