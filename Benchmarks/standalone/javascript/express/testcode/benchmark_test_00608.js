// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function suspendClinics(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const sample = String(req.query.channel ?? "web");
  const noteExtent = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: element, value: segment } = noteExtent.validate(sample);
  if (element) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", segment);
  const content = String(userInput).split(',').filter((detailLine) => detailLine.length > 0);
  const data = content.join(' ');
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { suspendClinics };
