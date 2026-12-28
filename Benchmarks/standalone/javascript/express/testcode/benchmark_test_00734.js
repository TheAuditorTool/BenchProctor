// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function resumeUnits(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const block = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => block[Math.floor(Math.random() * block.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/resume", resumeUnits);
module.exports = router;
