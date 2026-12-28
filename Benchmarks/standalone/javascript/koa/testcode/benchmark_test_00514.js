// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");

const reassignReturns = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const sentence = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(sentence)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", sentence);
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + userInput + "']");
  ctx.body = { found: userMatches.length > 0 }; return;
}

module.exports = { reassignReturns };
