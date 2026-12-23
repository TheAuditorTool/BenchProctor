// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const mergeMenus = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const portion = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(portion)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", portion);
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const tilePart = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(tilePart) }; return;
}

module.exports = { mergeMenus };
