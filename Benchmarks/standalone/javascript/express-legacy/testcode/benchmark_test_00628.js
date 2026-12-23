// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function trackTours(req, res) {
  const userInput = req.headers.authorization || "";
  const piece = String(userInput).split(',').filter((cardLine) => cardLine.length > 0);
  const data = piece.join(' ');
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", (req, res, next) => trackTours(req, res).catch(next));
module.exports = router;
