// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function mergePromotions(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(block))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", block);
  const data = nodeUtil.format("%s", userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", mergePromotions);
module.exports = router;
