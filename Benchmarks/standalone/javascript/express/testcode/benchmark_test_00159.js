// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function updatePlans(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = new Map([["value", String(userInput)]]);
  const data = segment.get("value") ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/update", updatePlans);
module.exports = router;
