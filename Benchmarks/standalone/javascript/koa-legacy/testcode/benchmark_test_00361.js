// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");
const Router = require("@koa/router");

const duplicateMemberships = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (lookupIssue) { data = userInput; }
  if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/duplicate", duplicateMemberships);
module.exports = router;
