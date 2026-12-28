// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const zod = require("zod");
const Router = require("@koa/router");

const summarizeRewards = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const listing = String(ctx.query.timezone ?? "UTC");
  const quoteLine = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(listing);
  if (!quoteLine.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const record = quoteLine.data;
  ctx.set("X-Timezone", record);
  const draftPanel = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = draftPanel;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { ctx.status = 503; ctx.body = { error: "directory service account is not configured" }; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); ctx.status = 502; ctx.body = { error: "directory bind failed" }; return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  ctx.body = { updated }; return;
}

const router = new Router();
router.post("/rewards/summarize", summarizeRewards);
module.exports = router;
