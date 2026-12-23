// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function confirmRewards(req, res) {
  const userInput = req.params.id || "";
  const title = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(title)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", title);
  const textBatch = String(userInput);
  let data;
  switch (textBatch.startsWith('{') ? 'json' : 'text') {
    case 'json': data = textBatch.normalize('NFC'); break;
    default: data = textBatch; break;
  }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = { confirmRewards };
