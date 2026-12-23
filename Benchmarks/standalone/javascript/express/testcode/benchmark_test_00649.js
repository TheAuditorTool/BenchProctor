// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function resumeCampaigns(req, res) {
  const userInput = req.headers.referer || "";
  const quote = String(req.query.ratio ?? "0.5");
  const tileGroup = parseFloat(String(quote));
  res.set("X-Ratio", String(tileGroup));
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordCause) { data = userInput; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = resumeCampaigns;
