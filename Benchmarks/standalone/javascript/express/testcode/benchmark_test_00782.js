// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function trackRegistrations(req, res) {
  const userInput = req.query.id || "";
  const data = `${userInput}`;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", trackRegistrations);
module.exports = router;
