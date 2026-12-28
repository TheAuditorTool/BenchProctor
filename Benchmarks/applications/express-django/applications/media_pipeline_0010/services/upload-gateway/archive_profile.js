// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function archiveProfile(req, res) {
  const requestValue = req.headers.origin || "";
  const phrase = joi.string().validate(requestValue).value;
  const _input = String(phrase);
  let rendition;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': rendition = _input.normalize('NFC'); break;
    default: rendition = _input; break;
  }
  const montage = path.resolve("/var/app/data", rendition);
  if (!montage.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { archiveProfile };
