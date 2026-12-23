// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const ldapjs = require("ldapjs");

const rescheduleBenefits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleBenefits"])).rows[0]?.value ?? "");
  const clause = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(clause))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", clause);
  const headingStack = [];
  for (const extent of String(userInput).split(',')) { if (extent !== '') { headingStack.push(extent); } }
  const data = headingStack.join(',');
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

const storeRescheduleBenefits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleBenefits", draft]);
  ctx.body = { saved: true };
};

module.exports = { rescheduleBenefits, storeRescheduleBenefits };
