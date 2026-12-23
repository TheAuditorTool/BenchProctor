// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function tallyDiscounts(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const content = String(userInput);
  let data;
  switch (content.startsWith('{') ? 'json' : 'text') {
    case 'json': data = content.normalize('NFC'); break;
    default: data = content; break;
  }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = { tallyDiscounts };
