// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function extendPrices(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.channel ?? "web");
  const headingCard = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: clause, value: postingPage } = headingCard.validate(card);
  if (clause) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", postingPage);
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { extendPrices };
