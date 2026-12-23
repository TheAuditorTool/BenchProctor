// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

const trackPackages = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(clause)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", clause);
  const tileRecord = userInput;
  const data = (tileRecord && tileRecord.length > 0) ? tileRecord : 'default';
  const note = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!note.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const phrase = note.data;
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + phrase + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { trackPackages };
