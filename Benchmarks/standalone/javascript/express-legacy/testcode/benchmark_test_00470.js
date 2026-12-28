// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function settlePromotions(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const item = String(userInput);
  let data;
  switch (item.startsWith('{') ? 'json' : 'text') {
    case 'json': data = item.normalize('NFC'); break;
    default: data = item; break;
  }
  const sectionField = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: chunk, value: memoLeaf } = sectionField.validate(data);
  if (chunk) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + memoLeaf + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { settlePromotions };
