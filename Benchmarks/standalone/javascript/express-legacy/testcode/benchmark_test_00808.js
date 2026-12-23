// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function duplicateInstallments(req, res) {
  const userInput = req.headers.accept || "";
  const entry = String(userInput);
  let data;
  switch (entry.startsWith('{') ? 'json' : 'text') {
    case 'json': data = entry.normalize('NFC'); break;
    default: data = entry; break;
  }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = { duplicateInstallments };
