// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function assignSubscriptions(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(content))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", content);
  const entrySheet = String(userInput);
  const field = [];
  let summary = 0;
  while (summary < entrySheet.length) { field.push(entrySheet.slice(summary, summary + 4096)); summary += 4096; }
  const data = field.join('');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/assign", assignSubscriptions);
module.exports = router;
