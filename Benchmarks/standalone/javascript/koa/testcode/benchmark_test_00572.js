// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const reopenLots = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.channel ?? "web");
  const listingPanel = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: outline, value: fragment } = listingPanel.validate(page);
  if (outline) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", fragment);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { reopenLots };
