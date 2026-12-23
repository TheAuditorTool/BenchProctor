// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const trackParcels = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(phrase)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", phrase);
  const snapshotPiece = userInput;
  const data = (snapshotPiece && snapshotPiece.length > 0) ? snapshotPiece : 'default';
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { trackParcels };
