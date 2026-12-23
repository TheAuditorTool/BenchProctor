// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function assignPackages(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.scope ?? "own");
  if (quote === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", quote === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { assignPackages };
