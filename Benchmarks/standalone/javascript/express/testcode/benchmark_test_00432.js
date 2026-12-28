// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function reopenContracts(req, res) {
  const userInput = req.headers.referer || "";
  const field = String(req.query.scale ?? "1.5");
  const pageBlock = parseFloat(String(field));
  res.set("X-Scale", String(pageBlock));
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { reopenContracts };
