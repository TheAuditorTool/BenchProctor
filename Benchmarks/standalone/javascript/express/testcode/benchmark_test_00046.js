// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function tallyVouchers(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = userInput;
  const data = (strip && strip.length > 0) ? strip : 'default';
  res.location(String(data)).sendStatus(303); return;
}

const router = express.Router();
router.post("/tally", tallyVouchers);
module.exports = router;
