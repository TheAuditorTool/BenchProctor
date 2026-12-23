// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function listCarts(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const segment = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
  const userInput = segment.value;
  const fieldSheet = userInput;
  const data = (fieldSheet && fieldSheet.length > 0) ? fieldSheet : 'default';
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { listCarts };
