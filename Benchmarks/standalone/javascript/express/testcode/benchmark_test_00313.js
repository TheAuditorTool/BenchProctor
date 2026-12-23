// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function confirmItineraries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmItineraries"])).rows[0]?.value ?? "");
  const passage = String(req.query.headline ?? "");
  if (passage) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: passage })); return;
  }
  const paragraphColumn = [];
  for (const phrase of String(userInput).split(',')) { if (phrase !== '') { paragraphColumn.push(phrase); } }
  const data = paragraphColumn.join(',');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

async function storeConfirmItineraries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmItineraries", draft]);
  res.json({ saved: true });
}

module.exports = { confirmItineraries, storeConfirmItineraries };
