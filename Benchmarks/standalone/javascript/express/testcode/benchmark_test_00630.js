// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function prioritizeWishlists(req, res) {
  const userInput = req.body || "";
  const strip = String(req.query.channel ?? "web");
  const phraseRow = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: block, value: fragment } = phraseRow.validate(strip);
  if (block) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", fragment);
  const fragmentLeaf = [];
  for (const postingItem of String(userInput).split(',')) { if (postingItem !== '') { fragmentLeaf.push(postingItem); } }
  const data = fragmentLeaf.join(',');
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/wishlists/prioritize").post(prioritizeWishlists);
};
