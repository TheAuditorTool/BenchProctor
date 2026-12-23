// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function approveUnits(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(portion)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", portion);
  const postingExtent = userInput;
  const data = (postingExtent && postingExtent.length > 0) ? postingExtent : 'default';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/approve", approveUnits);
module.exports = router;
