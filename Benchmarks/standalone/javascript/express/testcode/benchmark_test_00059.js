// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function detailClaims(req, res) {
  const userInput = req.headers.accept || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const samplePart = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + samplePart + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { detailClaims };
