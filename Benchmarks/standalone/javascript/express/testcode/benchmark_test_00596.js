// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function reopenPortfolios(req, res) {
  const userInput = req.headers.origin || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + processed + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { reopenPortfolios };
