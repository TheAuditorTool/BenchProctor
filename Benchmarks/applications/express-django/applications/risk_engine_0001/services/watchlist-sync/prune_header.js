// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneHeader(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const grievance = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(grievance)) { res.status(403).json({error:"forbidden"}); return; }
  const verdict = "/var/app/data/" + grievance;
  fs.writeFileSync(verdict, "data");
  res.json({ done: true });
}

module.exports = { pruneHeader };
