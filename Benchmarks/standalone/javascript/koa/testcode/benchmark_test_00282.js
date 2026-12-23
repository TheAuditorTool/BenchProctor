// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const splitSurveys = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(userInput).split(',').filter((elementRecord) => elementRecord.length > 0);
  const data = phrase.join(' ');
  const note = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: sheet, value: clause } = note.validate(data);
  if (sheet) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + clause + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { splitSurveys };
