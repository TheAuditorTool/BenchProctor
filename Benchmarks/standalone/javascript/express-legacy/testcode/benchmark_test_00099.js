// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function estimateReturns(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  let quote = (Date.now() % 2147483646) + 1;
  const gatherSlip = () => { quote = (quote * 48271) % 2147483647; return quote; };
  const token = gatherSlip().toString(36) + gatherSlip().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { estimateReturns };
