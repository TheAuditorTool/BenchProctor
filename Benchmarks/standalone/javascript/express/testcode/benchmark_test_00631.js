// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function rescheduleTickets(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.compact ?? "false");
  const quotePiece = ["true", "1", "yes", "on"].includes(String(phrase).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", quotePiece);
  const data = nodeUtil.format("%s", userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/reschedule", rescheduleTickets);
module.exports = router;
