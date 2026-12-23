// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function assignPromotions(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + userInput + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/assign", assignPromotions);
module.exports = router;
