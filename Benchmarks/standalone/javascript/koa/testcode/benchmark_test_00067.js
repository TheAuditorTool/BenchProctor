// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const settleStores = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(ctx.query.audience ?? "all");
  const chunkLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(slot);
  if (!chunkLeaf.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const draftRecord = chunkLeaf.data;
  ctx.set("X-Audience", draftRecord);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (replyCause) { data = userInput; }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { settleStores };
