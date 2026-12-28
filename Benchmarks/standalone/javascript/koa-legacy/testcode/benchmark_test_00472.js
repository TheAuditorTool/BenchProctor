// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

const detailTeams = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tile = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(tile))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", tile);
  const noteStack = String(userInput);
  const listing = Object.freeze({ payload: noteStack, size: Buffer.byteLength(noteStack) });
  if (listing.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listing.payload;
  const subjectColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!subjectColumn.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const rowSlip = subjectColumn.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + rowSlip + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { detailTeams };
