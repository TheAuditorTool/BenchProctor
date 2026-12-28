// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const Router = require("@koa/router");

const splitDonations = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(ctx.query.audience ?? "all");
  const chunkPage = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(row);
  if (!chunkPage.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const fragment = chunkPage.data;
  ctx.set("X-Audience", fragment);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (handlerException) { data = userInput; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/donations/split", splitDonations);
module.exports = router;
