// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function summarizeMemberships(req, res) {
  const userInput = req.headers.referer || "";
  const page = String(req.query.scale ?? "1.5");
  const listingRecord = parseFloat(String(page));
  res.set("X-Scale", String(listingRecord));
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { summarizeMemberships };
