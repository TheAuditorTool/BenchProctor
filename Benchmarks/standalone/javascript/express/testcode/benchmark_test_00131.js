// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function unlockWarranties(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const row = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(row))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", row);
  const entrySheet = String(userInput).split(',').filter((strip) => strip.length > 0);
  const data = entrySheet.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/warranties/unlock").post(unlockWarranties);
};
