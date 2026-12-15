// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function assignCarriers(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/assign", assignCarriers);
module.exports = router;
