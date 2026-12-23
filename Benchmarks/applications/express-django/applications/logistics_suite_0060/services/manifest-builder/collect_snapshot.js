// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function collectSnapshot(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const parcel = nodeUtil.format("%s", wording);
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ done: true });
}

module.exports = { collectSnapshot };
