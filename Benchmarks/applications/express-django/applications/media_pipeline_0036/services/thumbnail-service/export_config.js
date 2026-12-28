// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function exportConfig(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const montage = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { exportConfig };
