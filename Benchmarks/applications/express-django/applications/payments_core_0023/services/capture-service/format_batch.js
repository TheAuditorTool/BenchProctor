// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function formatBatch(req, res) {
  const requestValue = req.body.field || "";
  const headline = joi.string().validate(requestValue).value;
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const disbursement = tokens.join(' ');
  const resolved = path.resolve("/var/app/data", disbursement);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const ledger = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", ledger);
  res.json({ done: true });
}

module.exports = { formatBatch };
