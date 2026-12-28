// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function tallyBatches(req, res) {
  const userInput = req.headers.referer || "";
  const listing = String(userInput);
  const tilePiece = Object.freeze({ payload: listing, size: Buffer.byteLength(listing) });
  if (tilePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tilePiece.payload;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { tallyBatches };
