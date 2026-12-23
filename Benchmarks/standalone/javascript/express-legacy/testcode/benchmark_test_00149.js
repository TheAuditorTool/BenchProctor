// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const joi = require("joi");

async function submitPackages(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshotUnit = [];
  for (const subject of String(userInput).split(',')) { if (subject !== '') { snapshotUnit.push(subject); } }
  const data = snapshotUnit.join(',');
  const portion = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: quote, value: noticeCard } = portion.validate(data);
  if (quote) { res.status(400).json({error:"invalid"}); return; }
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + noticeCard + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

module.exports = { submitPackages };
