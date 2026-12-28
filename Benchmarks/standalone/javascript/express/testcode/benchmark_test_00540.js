// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function priceTimesheets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceTimesheets"])).rows[0]?.value ?? "");
  const notice = String(req.query.channel ?? "web");
  const itemSlip = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: entry, value: card } = itemSlip.validate(notice);
  if (entry) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", card);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

async function storePriceTimesheets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceTimesheets", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/timesheets/price").post(priceTimesheets);
  app.route("/timesheets/price/draft").post(storePriceTimesheets);
};
