// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function reserveEnrollments(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const part = String(userInput);
  let data;
  switch (part.startsWith('{') ? 'json' : 'text') {
    case 'json': data = part.normalize('NFC'); break;
    default: data = part; break;
  }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = reserveEnrollments;
