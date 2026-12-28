// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

const restoreRegistrations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(ctx.query.audience ?? "all");
  const passageUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(panel);
  if (!passageUnit.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const posting = passageUnit.data;
  ctx.set("X-Audience", posting);
  const reworkStack = (tile) => String(tile).trim();
  const data = reworkStack(userInput);
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { restoreRegistrations };
