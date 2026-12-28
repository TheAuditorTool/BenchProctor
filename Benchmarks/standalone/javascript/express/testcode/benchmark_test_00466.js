// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function reassignDeliveries(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const content = fs.openSync("/dev/urandom", "r");
  const recordField = Buffer.alloc(12);
  fs.readSync(content, recordField, 0, 12, null);
  fs.closeSync(content);
  const token = recordField.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reassignDeliveries };
