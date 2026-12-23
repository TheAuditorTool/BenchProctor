// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function settleExpenses(req, res) {
  const userInput = req.headers.origin || "";
  const paragraph = String(req.query.format ?? "short");
  const headingPage = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: record, value: card } = headingPage.validate(paragraph);
  if (record) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", card);
  const posting = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = posting.value;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { settleExpenses };
