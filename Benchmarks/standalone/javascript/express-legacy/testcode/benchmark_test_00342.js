// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reviewReceipts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = [];
  for (const columnStrip of String(userInput).split(',')) { if (columnStrip !== '') { outline.push(columnStrip); } }
  const data = outline.join(',');
  const ownerParam = String(req.query.owner ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const cell = '"' + String(ownerParam).replace(/"/g, '""') + '"';
  const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + cell + " = 1; ANALYZE users;");
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

const router = express.Router();
router.post("/review", (req, res, next) => reviewReceipts(req, res).catch(next));
module.exports = router;
