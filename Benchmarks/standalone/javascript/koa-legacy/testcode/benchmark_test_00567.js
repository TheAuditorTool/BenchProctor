// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const estimateUnits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const sheet = String(ctx.query.expanded ?? "true");
  const portionTile = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", portionTile);
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = estimateUnits;
