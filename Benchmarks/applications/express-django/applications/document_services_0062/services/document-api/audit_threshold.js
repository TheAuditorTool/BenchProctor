// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function auditThreshold(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const excerpt = joi.string().validate(requestValue).value;
  const dossier = nodeUtil.format("%s", excerpt);
  if (!/^(asc|desc|name|created)$/.test(String(dossier))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + dossier, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { auditThreshold };
