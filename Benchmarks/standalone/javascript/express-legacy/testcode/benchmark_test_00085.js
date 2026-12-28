// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function reviewPlans(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.channel ?? "web");
  const sentenceStack = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: card, value: part } = sentenceStack.validate(column);
  if (card) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", part);
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { reviewPlans };
