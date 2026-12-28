// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function pinBudgets(req, res) {
  const userInput = req.headers.referer || "";
  const headingLeaf = userInput;
  const data = (headingLeaf && headingLeaf.length > 0) ? headingLeaf : 'default';
  const itemPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + itemPart + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = { pinBudgets };
