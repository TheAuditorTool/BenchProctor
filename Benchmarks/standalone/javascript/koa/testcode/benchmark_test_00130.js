// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const joi = require("joi");
const Router = require("@koa/router");

const publishPeriods = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.channel ?? "web");
  const paragraphPage = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: clause, value: entry } = paragraphPage.validate(extent);
  if (clause) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", entry);
  const data = String(userInput).replace(/\u0000/g, "");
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

const router = new Router();
router.post("/publish", publishPeriods);
module.exports = router;
