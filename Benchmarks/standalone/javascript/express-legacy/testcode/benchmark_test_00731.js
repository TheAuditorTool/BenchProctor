// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function planPortfolios(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  process.stderr.write("user action: " + String(parsedNum) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", (req, res, next) => planPortfolios(req, res).catch(next));
module.exports = router;
