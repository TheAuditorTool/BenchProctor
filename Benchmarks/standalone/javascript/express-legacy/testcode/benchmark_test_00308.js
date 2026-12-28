// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const express = require("express");

async function notifyPrograms(req, res) {
  const userInput = req.body || "";
  const posting = String(req.query.skin ?? "config.json");
  const pageLine = "/var/app/data/" + path.basename(posting);
  res.set("X-Skin", fs.existsSync(pageLine) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyPrograms(req, res).catch(next));
module.exports = router;
