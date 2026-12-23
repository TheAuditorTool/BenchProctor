// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function mergeRoster(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const subject = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", caption);
  fs.unlinkSync("/var/app/data/" + subject);
  res.json({ done: true });
}

module.exports = { mergeRoster };
