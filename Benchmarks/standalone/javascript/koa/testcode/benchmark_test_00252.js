// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const reconcilePrograms = async (ctx) => {
  const userInput = ctx.request.body || "";
  const sample = String(userInput);
  let data;
  switch (sample.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sample.normalize('NFC'); break;
    default: data = sample; break;
  }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { reconcilePrograms };
