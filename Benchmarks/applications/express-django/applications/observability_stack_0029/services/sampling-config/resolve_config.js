// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function resolveConfig(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  let gauge;
  try { gauge = JSON.parse(tagline).value || tagline; }
  catch (e) { gauge = tagline; }
  const resolved = path.resolve("/var/app/data", gauge);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const cohort = resolved;
  fs.unlinkSync(cohort);
  res.json({ done: true });
}

module.exports = { resolveConfig };
