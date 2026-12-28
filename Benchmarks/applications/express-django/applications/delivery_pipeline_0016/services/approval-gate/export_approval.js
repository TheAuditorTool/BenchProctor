// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function exportApproval(req, res) {
  const requestValue = req.headers.origin || "";
  const synopsis = joi.string().validate(requestValue).value;
  const _raw = synopsis;
  const summary = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + summary).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { exportApproval };
