// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function notifyBenefits(req, res) {
  const userInput = req.query.id || "";
  const posting = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(posting))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", posting);
  const fieldPage = userInput;
  const data = (fieldPage && fieldPage.length > 0) ? fieldPage : 'default';
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyBenefits(req, res).catch(next));
module.exports = router;
