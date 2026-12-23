// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const reopenItineraries = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const topic = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(topic);
  const userInput = topic.value;
  const panelBatch = String(ctx.query.timezone ?? "UTC");
  const outline = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(panelBatch);
  if (!outline.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const detail = outline.data;
  ctx.set("X-Timezone", detail);
  const block = new Map([["value", String(userInput)]]);
  const data = block.get("value") ?? "";
  const remarkStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!remarkStrip.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const summary = remarkStrip.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + summary + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { reopenItineraries };
