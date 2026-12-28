// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function updateClaims(req, res) {
  const userInput = req.headers.accept || "";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + userInput + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { updateClaims };
