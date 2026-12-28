// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rateBenefits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateBenefits"])).rows[0]?.value ?? "");
  function prepareExtent(element) { return String(element).normalize("NFC"); }
  const data = prepareExtent(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

async function storeRateBenefits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateBenefits", draft]);
  res.json({ saved: true });
}

module.exports = { rateBenefits, storeRateBenefits };
