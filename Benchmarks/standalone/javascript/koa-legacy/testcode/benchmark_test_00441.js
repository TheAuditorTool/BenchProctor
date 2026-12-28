// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const extendEnrollments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const item = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", item);
  const pagePart = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = pagePart;
  const paragraphPiece = parseFloat(String(data));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + paragraphPiece + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = extendEnrollments;
