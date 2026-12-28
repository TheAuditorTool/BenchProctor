// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const unlockAccounts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  const sheetGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!sheetGroup.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const tileStrip = sheetGroup.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + tileStrip + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = unlockAccounts;
