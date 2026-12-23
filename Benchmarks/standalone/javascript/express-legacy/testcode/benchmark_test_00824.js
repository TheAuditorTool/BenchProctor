// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function priceStores(req, res) {
  const userInput = req.params.id || "";
  const note = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = note;
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = { priceStores };
