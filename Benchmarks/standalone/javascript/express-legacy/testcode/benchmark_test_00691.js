// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function finalizeMilestones(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + processed + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizeMilestones(req, res).catch(next));
module.exports = router;
