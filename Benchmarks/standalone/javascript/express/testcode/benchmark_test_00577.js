// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function confirmDevices(req, res) {
  const userInput = req.params.id || "";
  const tile = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(tile)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", tile);
  const titleEntry = String(userInput);
  let data;
  switch (titleEntry.startsWith('{') ? 'json' : 'text') {
    case 'json': data = titleEntry.normalize('NFC'); break;
    default: data = titleEntry; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = { confirmDevices };
