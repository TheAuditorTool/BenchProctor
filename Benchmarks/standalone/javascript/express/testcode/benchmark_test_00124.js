// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function finalizeVisits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(block))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", block);
  const data = nodeUtil.format("%s", userInput);
  const extentColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!extentColumn.success) { res.status(400).json({error:"invalid"}); return; }
  const item = extentColumn.data;
  process.stderr.write("user action: " + String(item) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", finalizeVisits);
module.exports = router;
