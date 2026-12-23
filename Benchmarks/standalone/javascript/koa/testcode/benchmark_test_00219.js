// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const estimateShipments = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const phrase = String(ctx.query.timezone ?? "UTC");
  const columnSheet = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(phrase);
  if (!columnSheet.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const note = columnSheet.data;
  ctx.set("X-Timezone", note);
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { estimateShipments };
