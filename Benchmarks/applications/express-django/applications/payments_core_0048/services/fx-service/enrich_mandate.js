// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function enrichMandate(req, res) {
  const requestValue = req.headers.origin || "";
  const tagline = joi.string().validate(requestValue).value;
  const text = String(tagline);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const disbursement = collected.join('');
  const ledger = path.resolve("/var/app/data", disbursement);
  if (!ledger.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(ledger).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { enrichMandate };
