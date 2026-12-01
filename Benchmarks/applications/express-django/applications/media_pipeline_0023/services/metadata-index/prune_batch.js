// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneBatch(req, res) {
  const quotation = req.body || "";
  const montage = quotation != null ? quotation : '';
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  fs.unlinkSync("/var/app/data/" + rendition);
  res.json({ done: true });
}

module.exports = { pruneBatch };
