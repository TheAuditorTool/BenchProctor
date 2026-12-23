// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function mergeShifts(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const topic = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!topic) { res.status(400).json({ error: "not an email address" }); return; }
  const sectionLot = topic[1];
  res.json({ domain: sectionLot }); return;
}

const router = express.Router();
router.post("/merge", mergeShifts);
module.exports = router;
