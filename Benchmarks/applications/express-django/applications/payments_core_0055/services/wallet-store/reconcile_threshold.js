// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function reconcileThreshold(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const remark = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(remark);
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { reconcileThreshold };
