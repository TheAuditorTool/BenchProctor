// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const reviewPeriods = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const summary = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: panelBlock, value: element } = summary.validate(data);
  if (panelBlock) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + element + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { reviewPeriods };
