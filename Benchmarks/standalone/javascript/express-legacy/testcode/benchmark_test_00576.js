// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function rateItineraries(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.session.data = String(processed);
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateItineraries(req, res).catch(next));
module.exports = router;
