// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const archivePayouts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const element = new Map([["value", String(userInput)]]);
  const data = element.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

module.exports = { archivePayouts };
