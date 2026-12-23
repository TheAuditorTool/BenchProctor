// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function extendUnits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const subject = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(subject);
  const userInput = subject.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const rowBlock = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: snapshot, value: content } = rowBlock.validate(data);
  if (snapshot) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + content + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { extendUnits };
