// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function assignPeriods(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.layout ?? "index.html");
  const noticeLeaf = path.resolve("/var/app/data", element);
  if (!noticeLeaf.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(noticeLeaf) ? "custom" : "standard");
  const page = [];
  page.push(String(userInput));
  const data = page.join("");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ done: true });
}

const router = express.Router();
router.post("/assign", assignPeriods);
module.exports = router;
