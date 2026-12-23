// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function mergeBatches(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const portion = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(portion))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", portion);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (streamFault) { data = userInput; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { mergeBatches };
