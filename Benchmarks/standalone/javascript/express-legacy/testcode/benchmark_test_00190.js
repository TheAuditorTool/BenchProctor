// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function archiveSeasons(req, res) {
  const userInput = req.params.id || "";
  const caption = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", caption);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { archiveSeasons };
