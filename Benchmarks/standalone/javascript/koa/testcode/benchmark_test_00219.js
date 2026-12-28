// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const pauseQuotes = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const row = String(userInput);
  const outlineBatch = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
  if (outlineBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = outlineBatch.payload;
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { pauseQuotes };
