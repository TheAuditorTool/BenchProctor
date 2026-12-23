// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function closeEvents(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeEvents"])).rows[0]?.value ?? "");
  const passage = String(req.query.headline ?? "");
  if (passage) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: passage })); return;
  }
  const recordLot = [];
  for (const phrase of String(userInput).split(',')) { if (phrase !== '') { recordLot.push(phrase); } }
  const data = recordLot.join(',');
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

async function storeCloseEvents(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeEvents", draft]);
  res.json({ saved: true });
}

module.exports = { closeEvents, storeCloseEvents };
