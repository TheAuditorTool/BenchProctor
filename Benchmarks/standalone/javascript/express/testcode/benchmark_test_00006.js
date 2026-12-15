// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function reschedulePlans(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { reschedulePlans };
