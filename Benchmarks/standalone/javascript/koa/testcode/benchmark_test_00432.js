// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const extendGrants = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(phrase)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", phrase);
  const quoteLeaf = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quoteLeaf;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = extendGrants;
