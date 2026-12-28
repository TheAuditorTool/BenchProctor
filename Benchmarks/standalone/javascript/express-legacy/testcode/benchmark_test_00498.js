// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const express = require("express");

async function holdMemberships(req, res) {
  const userInput = req.body || "";
  const columnRecord = String(req.query.skin ?? "config.json");
  const fragmentPiece = "/var/app/data/" + path.basename(columnRecord);
  res.set("X-Skin", fs.existsSync(fragmentPiece) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((pageGroup) => pageGroup.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/hold", (req, res, next) => holdMemberships(req, res).catch(next));
module.exports = router;
