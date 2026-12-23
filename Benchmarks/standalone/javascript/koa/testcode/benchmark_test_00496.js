// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const trackBudgets = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const fragment = String(ctx.query.zoom ?? "1");
  const headingSlip = parseFloat(String(fragment));
  ctx.set("X-Zoom", String(headingSlip));
  const phrase = new Map([["value", String(userInput)]]);
  const data = phrase.get("value") ?? "";
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { trackBudgets };
