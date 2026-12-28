// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function detailTours(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

const router = express.Router();
router.post("/detail", (req, res, next) => detailTours(req, res).catch(next));
module.exports = router;
