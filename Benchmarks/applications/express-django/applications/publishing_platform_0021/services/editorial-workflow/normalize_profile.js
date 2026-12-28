// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function normalizeProfile(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const byline = preface != null ? preface : '';
  let addendum = "";
  try { addendum = fs.realpathSync(path.resolve("/var/app/data", byline)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { normalizeProfile };
