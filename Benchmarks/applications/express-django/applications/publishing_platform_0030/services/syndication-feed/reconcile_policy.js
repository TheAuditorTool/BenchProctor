// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reconcilePolicy(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const parts = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const byline = parts.join(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(byline)) { res.status(403).json({error:"forbidden"}); return; }
  const addendum = "/var/app/data/" + byline;
  fs.renameSync("/var/app/uploads/incoming.part", addendum);
  res.json({ done: true });
}

module.exports = { reconcilePolicy };
