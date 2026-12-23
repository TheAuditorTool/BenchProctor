// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const submitBookings = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const title = String(ctx.query.timezone ?? "UTC");
  const draftItem = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(title);
  if (!draftItem.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sheet = draftItem.data;
  ctx.set("X-Timezone", sheet);
  const data = `${userInput}`;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { submitBookings };
