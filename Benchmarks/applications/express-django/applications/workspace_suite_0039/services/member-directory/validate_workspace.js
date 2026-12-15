// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function validateWorkspace(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  fs.unlinkSync("/var/app/data/" + headline);
  res.json({ done: true });
}

module.exports = { validateWorkspace };
