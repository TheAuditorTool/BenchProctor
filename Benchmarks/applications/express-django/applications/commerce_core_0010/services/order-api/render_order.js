// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function renderOrder(req, res) {
  const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const voucher = String(transcript).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}

module.exports = { renderOrder };
