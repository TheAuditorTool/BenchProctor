// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function verifyConfig(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = paragraph;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + arrears, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { verifyConfig };
