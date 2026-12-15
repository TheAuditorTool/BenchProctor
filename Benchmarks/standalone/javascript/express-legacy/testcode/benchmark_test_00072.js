// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function detailRosters(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailRosters"])).rows[0]?.value ?? "");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

async function storeDetailRosters(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailRosters", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/rosters/detail").post((req, res, next) => detailRosters(req, res).catch(next));
  app.route("/rosters/detail/draft").post((req, res, next) => storeDetailRosters(req, res).catch(next));
};
