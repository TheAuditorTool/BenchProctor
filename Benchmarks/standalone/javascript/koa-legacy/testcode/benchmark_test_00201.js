// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const createLots = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(posting))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", posting);
  const paragraphSlip = String(userInput);
  const record = Object.freeze({ payload: paragraphSlip, size: Buffer.byteLength(paragraphSlip) });
  if (record.size > 1048576) { throw new RangeError("payload too large"); }
  const data = record.payload;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { createLots };
