// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const pinLoans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = [String(userInput), ""].filter((slot) => slot.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { pinLoans };
