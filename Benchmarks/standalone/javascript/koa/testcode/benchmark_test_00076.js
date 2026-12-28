// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const summarizePrescriptions = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const slot = String(userInput);
  const headingLot = Object.freeze({ payload: slot, size: Buffer.byteLength(slot) });
  if (headingLot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = headingLot.payload;
  const page = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: recordPage, value: draftStrip } = page.validate(data);
  if (recordPage) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + draftStrip + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { summarizePrescriptions };
