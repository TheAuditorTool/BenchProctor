// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function finalizeClinics(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.format ?? "short");
  const passageRow = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: sample, value: segment } = passageRow.validate(cell);
  if (sample) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", segment);
  const content = String(userInput);
  let data;
  switch (content.startsWith('{') ? 'json' : 'text') {
    case 'json': data = content.normalize('NFC'); break;
    default: data = content; break;
  }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = finalizeClinics;
