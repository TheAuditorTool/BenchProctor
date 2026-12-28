// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function annotateBatch(req, res) {
  const citation = req.headers.accept || "";
  const _raw = citation;
  const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
  const remittance = path.resolve("/var/app/data", dunning);
  if (!remittance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", remittance);
  res.json({ done: true });
}

module.exports = { annotateBatch };
