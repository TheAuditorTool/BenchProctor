// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const finalizeProjects = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(ctx.query.audience ?? "all");
  const snapshotPart = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(panel);
  if (!snapshotPart.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const memo = snapshotPart.data;
  ctx.set("X-Audience", memo);
  const combineSlip = (tileItem) => String(tileItem).trim();
  const data = combineSlip(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize/:id", finalizeProjects);
module.exports = router;
