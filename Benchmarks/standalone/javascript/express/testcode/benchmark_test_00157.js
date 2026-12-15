// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function resumePledges(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumePledges"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

async function storeResumePledges(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumePledges", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/pledges/resume").post(resumePledges);
  app.route("/pledges/resume/draft").post(storeResumePledges);
};
