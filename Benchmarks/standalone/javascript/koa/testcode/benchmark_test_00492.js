// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const rateLoans = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(userInput);
  const textTile = [];
  let outline = 0;
  while (outline < fragment.length) { textTile.push(fragment.slice(outline, outline + 4096)); outline += 4096; }
  const data = textTile.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { rateLoans };
