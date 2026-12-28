// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reserveGuests(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveGuests"])).rows[0]?.value ?? "");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

async function storeReserveGuests(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveGuests", draft]);
  res.json({ saved: true });
}

module.exports = { reserveGuests, storeReserveGuests };
