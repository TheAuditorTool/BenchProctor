// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const notifyPositions = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const element = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(element))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", element);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = { notifyPositions };
