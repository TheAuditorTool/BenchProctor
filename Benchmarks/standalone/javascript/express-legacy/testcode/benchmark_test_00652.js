// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function planCategories(req, res) {
  const userInput = req.headers.origin || "";
  const notice = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(notice))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", notice);
  const tileRow = [];
  for (const clause of String(userInput).split(',')) { if (clause !== '') { tileRow.push(clause); } }
  const data = tileRow.join(',');
  const column = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: part, value: clauseEntry } = column.validate(data);
  if (part) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + clauseEntry + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = planCategories;
