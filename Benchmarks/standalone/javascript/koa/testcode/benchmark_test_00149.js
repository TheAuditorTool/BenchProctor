// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const approveClaims = async (ctx) => {
  const userInput = ctx.request.body || "";
  const snapshot = String(userInput);
  let data;
  switch (snapshot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = snapshot.normalize('NFC'); break;
    default: data = snapshot; break;
  }
  const rowEntry = parseFloat(String(data));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + rowEntry + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = approveClaims;
