// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function assignPayouts(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const part = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(part)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", part);
  const data = userInput != null ? userInput : '';
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { assignPayouts };
