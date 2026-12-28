// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function lockVisits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cell)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", cell);
  const data = [String(userInput), ""].filter((recordColumn) => recordColumn.length > 0)[0] ?? "";
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { lockVisits };
