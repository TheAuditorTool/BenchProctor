// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function summarizeChannels(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const chunk = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  const passageLine = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = passageLine;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

const router = express.Router();
router.post("/summarize", summarizeChannels);
module.exports = router;
