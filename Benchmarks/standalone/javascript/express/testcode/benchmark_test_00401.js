// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

async function mergeFleets(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: cardBlock, value: listingTile } = segment.validate(userInput);
  if (cardBlock) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + listingTile + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { mergeFleets };
