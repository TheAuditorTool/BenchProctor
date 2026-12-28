// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function createPlans(req, res) {
  const userInput = req.headers.origin || "";
  const heading = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", heading);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const listingUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + listingUnit + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { createPlans };
