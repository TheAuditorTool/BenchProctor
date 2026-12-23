// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function compactSchedule(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const byline = subject != null ? subject : '';
  const addendum = path.resolve("/var/app/data", byline);
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(addendum);
  res.json({ done: true });
}

module.exports = { compactSchedule };
