// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function duplicateCarts(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(req.query.device ?? "unknown");
  const excerptEntry = String(card).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + excerptEntry);
  const chunk = String(userInput).split(',').filter((excerpt) => excerpt.length > 0);
  const data = chunk.join(' ');
  console.info("user action: " + String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/duplicate", (req, res, next) => duplicateCarts(req, res).catch(next));
module.exports = router;
