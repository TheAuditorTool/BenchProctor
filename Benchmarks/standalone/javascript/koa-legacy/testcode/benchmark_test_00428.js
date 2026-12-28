// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const approveOrders = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(memo)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", memo);
  const textExtent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = textExtent.value;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { approveOrders };
