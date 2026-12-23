// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function activateStores(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = [];
  for (const panelStack of String(userInput).split(',')) { if (panelStack !== '') { detail.push(panelStack); } }
  const data = detail.join(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/activate", (req, res, next) => activateStores(req, res).catch(next));
module.exports = router;
