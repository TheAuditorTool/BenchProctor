// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const trackTasks = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(piece)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", piece);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { trackTasks };
