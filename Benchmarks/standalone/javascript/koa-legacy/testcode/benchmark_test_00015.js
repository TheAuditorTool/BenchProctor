// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const ldapjs = require("ldapjs");
const joi = require("joi");

const showCourses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showCourses"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (queryFailure) { data = userInput; }
  const element = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: paragraphStack, value: summary } = element.validate(data);
  if (paragraphStack) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { ctx.status = 503; ctx.body = { error: "directory service account is not configured" }; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); ctx.status = 502; ctx.body = { error: "directory bind failed" }; return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + summary + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  ctx.body = { updated }; return;
}

const storeShowCourses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showCourses", draft]);
  ctx.body = { saved: true };
};

module.exports = { showCourses, storeShowCourses };
