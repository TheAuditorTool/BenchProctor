// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function archiveContracts(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", archiveContracts);
module.exports = router;
