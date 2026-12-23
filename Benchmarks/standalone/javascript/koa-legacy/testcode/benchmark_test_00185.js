// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const extendLessons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const passageUnit = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(passageUnit))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", passageUnit);
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + userInput + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { extendLessons };
