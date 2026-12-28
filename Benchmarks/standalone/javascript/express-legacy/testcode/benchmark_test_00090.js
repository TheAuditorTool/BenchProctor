// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const express = require("express");

async function reassignDonations(req, res) {
  const userInput = req.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  const cellItem = new Set(["config.json", "index.html", "readme.md"]);
  if (!cellItem.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reassign", (req, res, next) => reassignDonations(req, res).catch(next));
module.exports = router;
