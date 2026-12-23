// SPDX-License-Identifier: Apache-2.0

async function reconcileTerms(req, res) {
  const userInput = req.headers.authorization || "";
  const slot = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", slot);
  const data = Buffer.from(userInput, "base64").toString();
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

module.exports = { reconcileTerms };
