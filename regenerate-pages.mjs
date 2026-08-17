import { allAsync } from './db.mjs';
import fs from 'fs';
import path from 'path';

// This module regenerates HTML pages from the database content
// Call it after content updates to update the static files

export async function regeneratePages() {
  try {
    const content = await allAsync('SELECT page, section, key, value FROM content');
    const grouped = {};

    content.forEach(item => {
      if (!grouped[item.page]) grouped[item.page] = {};
      if (!grouped[item.page][item.section]) grouped[item.page][item.section] = {};
      grouped[item.page][item.section][item.key] = item.value;
    });

    // Update index.html with new content
    if (grouped.home) {
      updateIndexPage(grouped.home, grouped.global);
    }

    console.log('✅ Pages regenerated from database');
    return true;
  } catch (err) {
    console.error('Error regenerating pages:', err);
    return false;
  }
}

function updateIndexPage(homeContent, globalContent) {
  let html = fs.readFileSync('./index.html', 'utf8');

  // Update hero section
  if (homeContent.hero) {
    const hero = homeContent.hero;
    html = html.replace(
      /<p class="eyebrow"><span><\/span>.*?<\/p>/,
      `<p class="eyebrow"><span></span> ${hero.eyebrow || ''}</p>`
    );
    if (hero.heading) {
      html = html.replace(
        /<h1>.*?<\/h1>/s,
        `<h1>${hero.heading}</h1>`
      );
    }
    if (hero.copy) {
      html = html.replace(
        /<p class="hero-copy">.*?<\/p>/,
        `<p class="hero-copy">${hero.copy}</p>`
      );
    }
  }

  // Update services
  if (homeContent.services) {
    const svc = homeContent.services;
    for (let i = 1; i <= 7; i++) {
      const titleSelector = new RegExp(`<h3>.*?Dienst ${i}.*?<\\/h3>`, 'i');
      if (svc[`service_${i}_title`]) {
        html = html.replace(titleSelector, `<h3>${svc[`service_${i}_title`]}</h3>`);
      }

      const descSelector = new RegExp(
        `(<h3>.*?${svc[`service_${i}_title`] || 'Dienst'}.*?<\\/h3>\\s*<p>).*?(<\\/p>)`,
        'i'
      );
      if (svc[`service_${i}_desc`]) {
        html = html.replace(descSelector, `$1${svc[`service_${i}_desc`]}$2`);
      }
    }
  }

  // Update contact in footer if provided
  if (globalContent && globalContent.contact) {
    const contact = globalContent.contact;
    if (contact.phone) {
      html = html.replace(
        /0472 30 33 08/g,
        contact.phone
      );
    }
    if (contact.email) {
      html = html.replace(
        /contact@cleanflip\.be/g,
        contact.email
      );
    }
    if (contact.address) {
      html = html.replace(
        /Poperingseweg 9, 8900 Ieper/g,
        contact.address
      );
    }
  }

  fs.writeFileSync('./index.html', html, 'utf8');
}
