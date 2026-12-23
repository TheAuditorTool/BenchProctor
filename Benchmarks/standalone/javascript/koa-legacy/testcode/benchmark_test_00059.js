// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const activateBalances = async (ctx) => {
  const userInput = ctx.request.body || "";
  const card = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", card);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const titleBlock = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + titleBlock + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { activateBalances };
