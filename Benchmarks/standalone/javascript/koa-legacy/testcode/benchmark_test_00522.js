// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const duplicateArticles = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const item = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(item)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", item);
  const recordGroup = String(userInput).split(',').filter((sample) => sample.length > 0);
  const data = recordGroup.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { duplicateArticles };
