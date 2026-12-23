// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const resumeInspections = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const item = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(item);
  const userInput = item.value;
  const snapshotTile = String(ctx.query.timezone ?? "UTC");
  const block = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(snapshotTile);
  if (!block.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const element = block.data;
  ctx.set("X-Timezone", element);
  const summary = new Map([["value", String(userInput)]]);
  const data = summary.get("value") ?? "";
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { resumeInspections };
