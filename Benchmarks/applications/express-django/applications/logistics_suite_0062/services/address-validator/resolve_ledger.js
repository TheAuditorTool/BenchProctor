// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resolveLedger(req, res) {
  const tagline = req.headers.authorization || "";
  const parcel = Buffer.from(tagline, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  fs.unlinkSync("/var/app/data/" + consignment);
  res.json({ done: true });
}

module.exports = { resolveLedger };
