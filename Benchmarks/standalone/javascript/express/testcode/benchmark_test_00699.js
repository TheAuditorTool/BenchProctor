// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function pinRegistrations(req, res) {
  const userInput = req.params.id || "";
  const noticePanel = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(noticePanel))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", noticePanel);
  const entryBlock = [];
  entryBlock.push(String(userInput));
  const data = entryBlock.join("");
  const clauseUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + clauseUnit + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { pinRegistrations };
