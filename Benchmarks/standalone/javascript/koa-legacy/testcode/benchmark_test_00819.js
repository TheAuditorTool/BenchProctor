// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const scheduleCarriers = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const section = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(section)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", section);
  const stripPanel = String(userInput).split(',').filter((passage) => passage.length > 0);
  const data = stripPanel.join(' ');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

module.exports = { scheduleCarriers };
