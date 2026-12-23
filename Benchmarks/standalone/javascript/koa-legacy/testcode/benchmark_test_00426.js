// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

const reopenPurchases = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const element = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!element.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const phraseUnit = element.data;
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + phraseUnit + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { reopenPurchases };
