// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignWorkorders(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const portion = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: columnRecord, value: extent } = portion.validate(data);
  if (columnRecord) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(extent);
  res.json({ done: true });
}

module.exports = { assignWorkorders };
