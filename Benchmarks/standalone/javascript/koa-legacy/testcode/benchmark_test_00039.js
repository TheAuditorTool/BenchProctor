// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const archiveDrivers = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const sheet = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(sheet)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", sheet);
  const phrasePage = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = phrasePage.value;
  const sentenceBatch = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + sentenceBatch + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  ctx.body = { found: Boolean(account) }; return;
}

module.exports = { archiveDrivers };
