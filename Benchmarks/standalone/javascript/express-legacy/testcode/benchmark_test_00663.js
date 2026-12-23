// SPDX-License-Identifier: Apache-2.0
const { db, renderMarkdown } = require("./shared");
const nunjucks = require("nunjucks");

async function listDevices(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listDevices"])).rows[0]?.value ?? "");
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = renderMarkdown(noteParam);
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

async function storeListDevices(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listDevices", draft]);
  res.json({ saved: true });
}

module.exports = { listDevices, storeListDevices };
