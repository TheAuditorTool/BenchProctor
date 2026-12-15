// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reviewAppointments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewAppointments"])).rows[0]?.value ?? "");
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    res.json({ city }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ done: true });
}

async function storeReviewAppointments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewAppointments", draft]);
  res.json({ saved: true });
}

module.exports = reviewAppointments;
module.exports.storeReviewAppointments = storeReviewAppointments;
