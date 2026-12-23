// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const Router = require("@koa/router");

const resumeTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const extentLeaf = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(extentLeaf))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", extentLeaf);
  const data = String(userInput).split(",").map((entry) => entry.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/transfers/resume", resumeTransfers);
module.exports = router;
