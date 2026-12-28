// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rateForecasts(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.scale ?? "1.5");
  const pageLine = parseFloat(String(cell));
  res.set("X-Scale", String(pageLine));
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { rateForecasts };
