// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function prioritizePrices(req, res) {
  const userInput = req.params.id || "";
  const note = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = note;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/prices/prioritize/:id").post((req, res, next) => prioritizePrices(req, res).catch(next));
};
