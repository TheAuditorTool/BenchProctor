// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function auditSnapshot(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const verdict = String(notice).split(/[ \t]+/).join(" ");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(verdict)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + verdict;
  fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { auditSnapshot };
