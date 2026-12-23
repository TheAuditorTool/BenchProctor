// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function detailSegments(req, res) {
  const userInput = req.headers.origin || "";
  const prepareUnit = (subject) => String(subject).trim();
  const data = prepareUnit(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = detailSegments;
