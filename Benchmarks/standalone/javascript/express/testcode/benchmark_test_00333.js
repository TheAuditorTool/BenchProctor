// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function activateGuests(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sentence))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sentence);
  const [data] = String(userInput).split(',');
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { activateGuests };
