// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function confirmGuests(req, res) {
  const userInput = req.body.field || "";
  const detail = userInput;
  const data = (detail && detail.length > 0) ? detail : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + data + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmGuests(req, res).catch(next));
module.exports = router;
