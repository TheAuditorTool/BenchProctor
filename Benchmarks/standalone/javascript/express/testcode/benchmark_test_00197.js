// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function confirmArticles(req, res) {
  const userInput = req.body || "";
  const subject = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = subject;
  const recordCount = parseInt(String(data), 10);
  const elementRow = Math.imul(recordCount, 16) >>> 0;
  if (elementRow !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(elementRow);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/confirm", confirmArticles);
module.exports = router;
