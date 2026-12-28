// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function closeBadges(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeBadges"])).rows[0]?.value ?? "");
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subtitleParam })); return;
  }
  const data = userInput != null ? userInput : '';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

async function storeCloseBadges(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeBadges", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/badges/close").post((req, res, next) => closeBadges(req, res).catch(next));
  app.route("/badges/close/draft").post((req, res, next) => storeCloseBadges(req, res).catch(next));
};
