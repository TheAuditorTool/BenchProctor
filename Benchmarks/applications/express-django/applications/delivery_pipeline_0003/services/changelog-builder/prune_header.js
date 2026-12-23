// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function pruneHeader(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const caption = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(caption).split("\n").forEach(collect);
  const headline = lines.join("\n");
  const notice = path.resolve("/var/app/data", headline);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(notice, "data");
  res.json({ done: true });
}

module.exports = { pruneHeader };
