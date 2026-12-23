// SPDX-License-Identifier: Apache-2.0

async function lockTours(req, res) {
  const userInput = req.headers.authorization || "";
  const title = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(title))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", title);
  const data = Buffer.from(userInput, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + data + " LIMIT 10); ANALYZE users;");
  res.json({ done: true });
}

module.exports = { lockTours };
