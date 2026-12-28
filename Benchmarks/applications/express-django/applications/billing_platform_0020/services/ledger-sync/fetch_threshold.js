// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function fetchThreshold(req, res) {
  const requestValue = req.body.field || "";
  const phrase = joi.string().validate(requestValue).value;
  const _raw = phrase;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const arrears = "/var/app/data/" + remittance;
  fs.renameSync("/var/app/uploads/incoming.part", arrears);
  res.json({ done: true });
}

module.exports = { fetchThreshold };
