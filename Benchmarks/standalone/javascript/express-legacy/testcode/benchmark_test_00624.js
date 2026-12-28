// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function rankKits(req, res) {
  const userInput = req.headers.origin || "";
  const part = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", part);
  const tileStack = [];
  for (const card of String(userInput).split(',')) { if (card !== '') { tileStack.push(card); } }
  const data = tileStack.join(',');
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { rankKits };
