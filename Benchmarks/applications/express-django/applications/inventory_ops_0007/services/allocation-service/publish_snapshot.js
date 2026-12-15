// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishSnapshot(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const backorder = /^([\s\S]*)$/.exec(String(notice))[1];
  fs.unlinkSync("/var/app/data/" + backorder);
  res.json({ done: true });
}

module.exports = { publishSnapshot };
