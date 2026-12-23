// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function updateRentals(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const blockEntry = userInput;
  const data = (blockEntry && blockEntry.length > 0) ? blockEntry : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { updateRentals };
