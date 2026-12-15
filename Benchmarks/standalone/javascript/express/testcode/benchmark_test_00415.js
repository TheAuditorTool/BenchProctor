// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function priceAppointments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceAppointments"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(processed)).sendStatus(303); return;
}

async function storePriceAppointments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceAppointments", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/appointments/price").post(priceAppointments);
  app.route("/appointments/price/draft").post(storePriceAppointments);
};
