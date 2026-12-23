// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function loadLedger(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const received = { value: String(heading), receivedAt: Date.now() };
  const { value: transcript } = received;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(transcript)) { res.status(403).json({error:"forbidden"}); return; }
  const headline = "/var/app/data/" + transcript;
  fs.unlinkSync(headline);
  res.json({ done: true });
}

module.exports = { loadLedger };
