// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function renderProfile(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const fields = new Map([["value", String(headline)]]);
  const bulletin = fields.get("value") ?? "";
  const excerpt = "/var/app/data/" + path.basename(bulletin);
  fs.renameSync("/var/app/uploads/incoming.part", excerpt);
  res.json({ done: true });
}

module.exports = { renderProfile };
