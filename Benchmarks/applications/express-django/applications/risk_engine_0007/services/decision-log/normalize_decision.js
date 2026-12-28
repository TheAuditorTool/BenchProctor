// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function normalizeDecision(req, res) {
  const requestValue = req.body.field || "";
  const headline = joi.string().validate(requestValue).value;
  const verdict = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  let grievance = "";
  try { grievance = fs.realpathSync(path.resolve("/var/app/data", verdict)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(grievance);
  res.json({ done: true });
}

module.exports = { normalizeDecision };
