// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function annotateBatch(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const phrase = joi.string().validate(requestValue).value;
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  const resolved = path.resolve("/var/app/data", backorder);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const restock = resolved;
  const fileContent = fs.readFileSync(restock, "utf8");
  res.send(fileContent);
}

module.exports = { annotateBatch };
