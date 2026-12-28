// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const express = require("express");

async function holdTickets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdTickets"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

async function storeHoldTickets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdTickets", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/hold", (req, res, next) => holdTickets(req, res).catch(next));
router.post("/hold/draft", (req, res, next) => storeHoldTickets(req, res).catch(next));
module.exports = router;
