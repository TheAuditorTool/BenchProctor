// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const publishSuppliers = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const snapshot = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(snapshot))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", snapshot);
  const [data] = String(userInput).split(',');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { publishSuppliers };
