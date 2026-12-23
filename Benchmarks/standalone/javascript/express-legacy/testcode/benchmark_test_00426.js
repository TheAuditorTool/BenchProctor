// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const express = require("express");

async function prioritizeCategories(req, res) {
  const userInput = req.query.id || "";
  const record = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(record)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", record);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeCategories(req, res).catch(next));
module.exports = router;
