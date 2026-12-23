// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function verifySchedule(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const handshake = trim(blurb);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const persona = "/var/app/data/" + handshake;
  fs.copyFileSync(persona, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { verifySchedule };
