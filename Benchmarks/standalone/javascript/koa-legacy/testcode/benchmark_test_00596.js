// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const Router = require("@koa/router");

const unlockTasks = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const element = zod.z.string().safeParse(requestValue);
  const userInput = element.success ? element.data : requestValue;
  const partSlip = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(partSlip)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", partSlip);
  const detail = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = detail;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/unlock", unlockTasks);
module.exports = router;
