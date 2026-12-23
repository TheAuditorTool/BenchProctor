// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function submitEnrollments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitEnrollments"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

async function storeSubmitEnrollments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitEnrollments", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/submit", submitEnrollments);
router.post("/submit/draft", storeSubmitEnrollments);
module.exports = router;
