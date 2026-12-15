// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function scheduleQuotes(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/schedule", (req, res, next) => scheduleQuotes(req, res).catch(next));
module.exports = router;
