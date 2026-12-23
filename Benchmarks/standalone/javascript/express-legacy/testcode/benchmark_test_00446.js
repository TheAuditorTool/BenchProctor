// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");
const express = require("express");

async function schedulePackages(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:schedulePackages"])).rows[0]?.value ?? "");
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ done: true });
}

async function storeSchedulePackages(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:schedulePackages", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/schedule", (req, res, next) => schedulePackages(req, res).catch(next));
router.post("/schedule/draft", (req, res, next) => storeSchedulePackages(req, res).catch(next));
module.exports = router;
