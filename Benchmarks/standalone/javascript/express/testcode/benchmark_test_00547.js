// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function tallyLessons(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(sentence)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", sentence);
  const data = String(userInput).split(",").map((partSheet) => partSheet.trim()).join(",");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { tallyLessons };
