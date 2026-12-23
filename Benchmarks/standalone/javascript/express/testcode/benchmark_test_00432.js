// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function unlockDeposits(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(slot)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", slot);
  const blockPiece = userInput;
  const data = (blockPiece && blockPiece.length > 0) ? blockPiece : 'default';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const notice = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + notice + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/unlock", unlockDeposits);
module.exports = router;
