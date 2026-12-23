// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const submitBids = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const element = [];
  const combineLine = (summaryExtent) => { element.push(summaryExtent); };
  String(userInput).split("\n").forEach(combineLine);
  const data = element.join("\n");
  const detail = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!detail.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const summary = detail.data;
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + summary + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { submitBids };
