// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

const cancelCoupons = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const panelRecord = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(panelRecord)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", panelRecord);
  const cellCard = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + cellCard + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { cancelCoupons };
