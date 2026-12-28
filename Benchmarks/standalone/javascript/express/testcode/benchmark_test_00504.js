// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function showCustomers(req, res) {
  const requestValue = req.params.id || "";
  const block = zod.z.string().safeParse(requestValue);
  const userInput = block.success ? block.data : requestValue;
  const stripStack = String(req.query.channel ?? "web");
  const outline = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: quoteStack, value: cardBlock } = outline.validate(stripStack);
  if (quoteStack) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", cardBlock);
  const memoField = [];
  memoField.push(String(userInput));
  const data = memoField.join("");
  const contentBatch = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(contentBatch) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/show/:id", showCustomers);
module.exports = router;
