// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishSchedule(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const fields = new Map([["value", String(phrase)]]);
  const parcel = fields.get("value") ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(parcel)) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = "/var/app/data/" + parcel;
  fs.copyFileSync(consignment, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { publishSchedule };
