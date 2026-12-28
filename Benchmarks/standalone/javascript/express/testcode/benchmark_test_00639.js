// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function confirmRosters(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let row = (Date.now() % 2147483646) + 1;
  const deriveCard = () => { row = (row * 48271) % 2147483647; return row; };
  const token = deriveCard().toString(36) + deriveCard().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { confirmRosters };
