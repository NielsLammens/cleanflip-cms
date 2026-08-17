import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = `${__dirname}/cms.db`;

let db;

export function getDb() {
  if (!db) {
    db = new sqlite3.Database(DB_PATH);
    db.configure('busyTimeout', 5000);
  }
  return db;
}

export function initDb() {
  return new Promise((resolve, reject) => {
    const database = getDb();

    database.serialize(() => {
      database.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          name TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) reject(err);
      });

      database.run(`
        CREATE TABLE IF NOT EXISTS content (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          page TEXT NOT NULL,
          section TEXT NOT NULL,
          key TEXT NOT NULL,
          value TEXT,
          type TEXT DEFAULT 'text',
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(page, section, key)
        )
      `, (err) => {
        if (err) reject(err);
      });

      database.run(`
        CREATE TABLE IF NOT EXISTS audit_log (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER,
          action TEXT,
          page TEXT,
          section TEXT,
          old_value TEXT,
          new_value TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id)
        )
      `, (err) => {
        if (err) reject(err);
        else {
          seedInitialContent().then(resolve).catch(reject);
        }
      });
    });
  });
}

function seedInitialContent() {
  return new Promise((resolve, reject) => {
    const database = getDb();
    const initialContent = [
      // Home page
      ['home', 'hero', 'eyebrow', 'Ontruiming & schoonmaak van A tot Z'],
      ['home', 'hero', 'heading', 'Van vol of vervuild<br>naar <em>helemaal klaar.</em>'],
      ['home', 'hero', 'copy', 'Wij ontruimen, halen afval op en maken grondig schoon. Snel geregeld, discreet uitgevoerd en netjes opgeleverd.'],

      // Contact info
      ['global', 'contact', 'phone', '0472 30 33 08'],
      ['global', 'contact', 'email', 'contact@cleanflip.be'],
      ['global', 'contact', 'address', 'Poperingseweg 9, 8900 Ieper'],
      ['global', 'contact', 'vat', 'BE1010981609'],

      // Services (7 services)
      ['home', 'services', 'service_1_title', 'Inboedel ontruimen'],
      ['home', 'services', 'service_1_desc', 'Volledige of gedeeltelijke ontruiming van woningen, kelders, zolders en garages.'],
      ['home', 'services', 'service_2_title', 'Afval ophalen aan huis'],
      ['home', 'services', 'service_2_desc', 'Ophaling van grofvuil, oude meubels en ander niet-gevaarlijk afval op afspraak.'],
      ['home', 'services', 'service_3_title', 'Vervuilde woningen'],
      ['home', 'services', 'service_3_desc', 'Discreet leeghalen en grondig reinigen van sterk vervuilde of verwaarloosde woningen.'],
      ['home', 'services', 'service_4_title', 'Verkoop & verhuur'],
      ['home', 'services', 'service_4_desc', 'Grondige schoonmaak zodat de woning fris, toonbaar en klaar voor overdracht is.'],
      ['home', 'services', 'service_5_title', 'Na bouw of renovatie'],
      ['home', 'services', 'service_5_desc', 'Fijnstof, stickers en bouwresten weg voor een gebruiksklare oplevering.'],
      ['home', 'services', 'service_6_title', 'Gemeenschappelijke delen'],
      ['home', 'services', 'service_6_desc', 'Periodiek onderhoud van inkomhallen, trappen, liften en gangen in appartementsgebouwen.'],
      ['home', 'services', 'service_7_title', 'Commerciële panden'],
      ['home', 'services', 'service_7_desc', 'Betrouwbare eenmalige of periodieke schoonmaak voor winkels, kantoren en praktijkruimtes.'],

      // Process steps
      ['home', 'process', 'step_1_title', 'Vertel ons wat er nodig is'],
      ['home', 'process', 'step_1_desc', 'Stuur enkele gegevens en eventueel foto\'s mee. Zo kunnen we snel en correct inschatten.'],
      ['home', 'process', 'step_2_title', 'Ontvang een duidelijke offerte'],
      ['home', 'process', 'step_2_desc', 'U krijgt een transparant voorstel met scope, timing en prijs — zonder verrassingen.'],
      ['home', 'process', 'step_3_title', 'Wij regelen de rest'],
      ['home', 'process', 'step_3_desc', 'Ons team voert alles zorgvuldig uit en levert de ruimte netjes volgens afspraak op.'],

      // Reasons
      ['home', 'reasons', 'reason_1_title', 'Snel beschikbaar'],
      ['home', 'reasons', 'reason_1_desc', 'We schakelen vlot en plannen efficiënt, ook wanneer een opleverdatum dichtbij komt.'],
      ['home', 'reasons', 'reason_2_title', 'Discreet & respectvol'],
      ['home', 'reasons', 'reason_2_desc', 'Elke situatie behandelen we professioneel, zonder oordeel en met respect voor uw privacy.'],
      ['home', 'reasons', 'reason_3_title', 'Verantwoord afgevoerd'],
      ['home', 'reasons', 'reason_3_desc', 'We sorteren bruikbare spullen en afval waar mogelijk en voeren alles correct af.'],
      ['home', 'reasons', 'reason_4_title', 'Afspraak is afspraak'],
      ['home', 'reasons', 'reason_4_desc', 'Duidelijke communicatie, een transparante prijs en een verzorgde oplevering.'],

      // FAQ
      ['home', 'faq', 'faq_1_q', 'Moet ik vooraf alles sorteren?'],
      ['home', 'faq', 'faq_1_a', 'Nee. U kunt aangeven wat zeker moet blijven; wij kunnen het overige materiaal tijdens de ontruiming sorteren en correct afvoeren.'],
      ['home', 'faq', 'faq_2_q', 'Kunnen jullie ook enkel afval ophalen?'],
      ['home', 'faq', 'faq_2_a', 'Zeker. Ook voor een eenmalige ophaling van grofvuil of oude meubels kunt u een aanvraag doen.'],
      ['home', 'faq', 'faq_3_q', 'Hoe wordt de prijs bepaald?'],
      ['home', 'faq', 'faq_3_a', 'Dat hangt onder meer af van het volume, de bereikbaarheid, het type werk en de gewenste timing. Met foto\'s kunnen we vaak snel een gerichte inschatting maken.'],
      ['home', 'faq', 'faq_4_q', 'Werken jullie ook voor syndici en bedrijven?'],
      ['home', 'faq', 'faq_4_a', 'Ja. Zowel eenmalige opdrachten als periodiek onderhoud van gemeenschappelijke delen en commerciële panden zijn mogelijk.'],
    ];

    database.serialize(() => {
      initialContent.forEach(([page, section, key, value]) => {
        database.run(
          `INSERT OR IGNORE INTO content (page, section, key, value) VALUES (?, ?, ?, ?)`,
          [page, section, key, value],
          (err) => {
            if (err) console.error(`Error seeding ${page}/${section}/${key}:`, err);
          }
        );
      });
      resolve();
    });
  });
}

export function runAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().run(query, params, function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

export function getAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().get(query, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export function allAsync(query, params = []) {
  return new Promise((resolve, reject) => {
    getDb().all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
}
