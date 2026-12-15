// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function confirmKits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmKits"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  console.info("user action: " + String(processed));
  res.json({ done: true });
}

async function storeConfirmKits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmKits", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/kits/confirm").post(confirmKits);
  app.route("/kits/confirm/draft").post(storeConfirmKits);
};
