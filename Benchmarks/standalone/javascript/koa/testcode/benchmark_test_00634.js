// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const publishCampaigns = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const sentence = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sentence))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sentence);
  const sentenceTile = String(userInput);
  let data;
  switch (sentenceTile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sentenceTile.normalize('NFC'); break;
    default: data = sentenceTile; break;
  }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { publishCampaigns };
