// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateTicket(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const _raw = preface;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.writeFileSync("/var/uploads/" + inquiry, "data");
  res.json({ done: true });
}

module.exports = { rotateTicket };
