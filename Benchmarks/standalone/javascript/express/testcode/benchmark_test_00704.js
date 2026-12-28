// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function updateFleets(req, res) {
  const userInput = req.params.id || "";
  const fragment = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", fragment);
  const piecePanel = [];
  piecePanel.push(String(userInput));
  const data = piecePanel.join("");
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { updateFleets };
