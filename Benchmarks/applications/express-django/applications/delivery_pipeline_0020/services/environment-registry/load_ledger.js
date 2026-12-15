// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function loadLedger(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const summary = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(summary));
  const notice = chunks.join("");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(notice)) { res.status(403).json({error:"forbidden"}); return; }
  const wording = "/var/app/data/" + notice;
  fs.unlinkSync(wording);
  res.json({ done: true });
}

module.exports = { loadLedger };
