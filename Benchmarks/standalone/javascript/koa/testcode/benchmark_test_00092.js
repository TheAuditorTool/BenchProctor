// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const createTeams = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(piece)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", piece);
  const titleRecord = [];
  for (const outline of String(userInput).split(',')) { if (outline !== '') { titleRecord.push(outline); } }
  const data = titleRecord.join(',');
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { createTeams };
