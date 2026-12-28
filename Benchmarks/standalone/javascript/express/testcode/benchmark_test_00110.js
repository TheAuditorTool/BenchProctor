// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function resumePortfolios(req, res) {
  const userInput = req.body || "";
  const notice = String(req.query.channel ?? "web");
  const postingBlock = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: fragment, value: strip } = postingBlock.validate(notice);
  if (fragment) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", strip);
  const row = [];
  for (const quoteStack of String(userInput).split(',')) { if (quoteStack !== '') { row.push(quoteStack); } }
  const data = row.join(',');
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = { resumePortfolios };
