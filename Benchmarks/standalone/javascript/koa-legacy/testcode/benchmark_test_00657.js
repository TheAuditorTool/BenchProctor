// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const tallyDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceCause) { data = userInput; }
  const detail = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: noticeSheet, value: outline } = detail.validate(data);
  if (noticeSheet) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + outline + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { tallyDispatches };
