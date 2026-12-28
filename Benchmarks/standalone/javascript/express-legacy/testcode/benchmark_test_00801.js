// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function restoreProposals(req, res) {
  const userInput = req.headers.referer || "";
  const remark = String(userInput);
  const chunkItem = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (chunkItem.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunkItem.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = restoreProposals;
