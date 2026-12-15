// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function extendCustomers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendCustomers"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(processed));
  res.json({ done: true });
}

async function storeExtendCustomers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendCustomers", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/customers/extend").post((req, res, next) => extendCustomers(req, res).catch(next));
  app.route("/customers/extend/draft").post((req, res, next) => storeExtendCustomers(req, res).catch(next));
};
