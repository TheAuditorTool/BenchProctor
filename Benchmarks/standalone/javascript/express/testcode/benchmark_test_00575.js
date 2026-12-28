// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");

async function createParcels(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createParcels"])).rows[0]?.value ?? "");
  const record = String(req.query.scale ?? "1.5");
  const itemLot = parseFloat(String(record));
  res.set("X-Scale", String(itemLot));
  const data = [String(userInput), ""].filter((passage) => passage.length > 0)[0] ?? "";
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

async function storeCreateParcels(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createParcels", draft]);
  res.json({ saved: true });
}

module.exports = { createParcels, storeCreateParcels };
