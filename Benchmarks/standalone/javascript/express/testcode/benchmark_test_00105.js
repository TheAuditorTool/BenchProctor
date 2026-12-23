// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function mergeAgreements(req, res) {
  const userInput = req.body?.field || "";
  const section = userInput;
  const data = (section && section.length > 0) ? section : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const clauseBatch = drizzle({ client: new Database(":memory:") });
  await clauseBatch.all(sql.raw("SELECT id, name FROM users ORDER BY " + data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", mergeAgreements);
module.exports = router;
