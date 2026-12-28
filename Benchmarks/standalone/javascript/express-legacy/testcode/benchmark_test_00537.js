// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function archiveCredits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveCredits"])).rows[0]?.value ?? "");
  function prepareRow(topic) { return String(topic).normalize("NFC"); }
  const data = prepareRow(userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
  res.send(page);
}

async function storeArchiveCredits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveCredits", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/credits/archive").post((req, res, next) => archiveCredits(req, res).catch(next));
  app.route("/credits/archive/draft").post((req, res, next) => storeArchiveCredits(req, res).catch(next));
};
