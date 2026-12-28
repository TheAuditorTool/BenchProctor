// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");

const reserveBenefits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", fragment);
  const contentPart = String(userInput);
  const slot = [];
  let page = 0;
  while (page < contentPart.length) { slot.push(contentPart.slice(page, page + 4096)); page += 4096; }
  const data = slot.join('');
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

module.exports = { reserveBenefits };
