// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const Router = require("@koa/router");

const holdVehicles = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const entry = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entry);
  const userInput = entry.value;
  const fieldRow = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(fieldRow))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", fieldRow);
  const data = String(userInput).split(",").map((note) => note.trim()).join(",");
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/vehicles/hold", holdVehicles);
module.exports = router;
