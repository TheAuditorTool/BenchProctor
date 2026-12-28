// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const approveTransfers = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const passageItem = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(passageItem))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", passageItem);
  const chunkUnit = String(userInput);
  let data;
  switch (chunkUnit.startsWith('{') ? 'json' : 'text') {
    case 'json': data = chunkUnit.normalize('NFC'); break;
    default: data = chunkUnit; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { approveTransfers };
