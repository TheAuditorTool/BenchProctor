// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function splitCustomers(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(content))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", content);
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + userInput + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = splitCustomers;
