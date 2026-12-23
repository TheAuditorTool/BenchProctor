// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function collectProfile(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const handshake = trim(note);
  const subtitle = "/var/app/data/" + path.basename(handshake);
  fs.copyFileSync(subtitle, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { collectProfile };
