// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

const detailDeliveries = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const portion = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(portion))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", portion);
  const [data] = String(userInput).split(',');
  const quoteUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!quoteUnit.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const chunk = quoteUnit.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + chunk + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { detailDeliveries };
