// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function fetchRevision(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const summary = joi.string().validate(requestValue).value;
  const addendum = summary != null ? summary : '';
  const byline = path.resolve("/var/app/data", addendum);
  if (!byline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(byline, "data");
  res.json({ done: true });
}

module.exports = { fetchRevision };
