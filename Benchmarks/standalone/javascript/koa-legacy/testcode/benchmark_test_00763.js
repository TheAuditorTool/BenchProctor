// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const ldapjs = require("ldapjs");
const joi = require("joi");

const holdEnrollments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdEnrollments"])).rows[0]?.value ?? "");
  const outline = String(ctx.query.channel ?? "web");
  const segmentPanel = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: topic, value: summary } = segmentPanel.validate(outline);
  if (topic) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", summary);
  const element = String(userInput);
  const stripLine = [];
  let block = 0;
  while (block < element.length) { stripLine.push(element.slice(block, block + 4096)); block += 4096; }
  const data = stripLine.join('');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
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

const storeHoldEnrollments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdEnrollments", draft]);
  ctx.body = { saved: true };
};

module.exports = { holdEnrollments, storeHoldEnrollments };
