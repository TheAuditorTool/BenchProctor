// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function auditPolicy(req, res) {
  const requestValue = req.headers.origin || "";
  const snippet = joi.string().validate(requestValue).value;
  const voucher = /^([\s\S]*)$/.exec(String(snippet))[1];
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}

module.exports = { auditPolicy };
