// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function extendPayouts(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(req.query.device ?? "unknown");
  const recordSheet = String(cell).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + recordSheet);
  const card = String(userInput).split(',').filter((sentence) => sentence.length > 0);
  const data = card.join(' ');
  const tileCard = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(tileCard));
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendPayouts(req, res).catch(next));
module.exports = router;
