// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

async function closeBookings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeBookings"])).rows[0]?.value ?? "");
  const detail = String(req.query.receipt ?? "");
  if (detail) {
    try { jsonwebtoken.verify(String(detail), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const data = [String(userInput), ""].filter((noticeCard) => noticeCard.length > 0)[0] ?? "";
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

async function storeCloseBookings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeBookings", draft]);
  res.json({ saved: true });
}

module.exports = { closeBookings, storeCloseBookings };
