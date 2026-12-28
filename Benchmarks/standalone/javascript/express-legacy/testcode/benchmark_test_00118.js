// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function reviewDepartments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const quote = userInput;
  const data = (quote && quote.length > 0) ? quote : 'default';
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: accounts.length }); return;
}

module.exports = { reviewDepartments };
