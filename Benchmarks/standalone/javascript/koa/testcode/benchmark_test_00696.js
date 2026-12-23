// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const ldapjs = require("ldapjs");
const zod = require("zod");
const Router = require("@koa/router");

const rankParcels = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankParcels"])).rows[0]?.value ?? "");
  const data = String(userInput).replace(/\u0000/g, "");
  const sheet = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!sheet.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sampleUnit = sheet.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + sampleUnit + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

const storeRankParcels = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankParcels", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/parcels/rank", rankParcels);
router.post("/parcels/rank/draft", storeRankParcels);
module.exports = router;
