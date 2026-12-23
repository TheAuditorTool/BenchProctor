// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const express = require("express");

async function rankCarriers(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const listingSheet = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(listingSheet)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", listingSheet);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

const router = express.Router();
router.post("/rank", (req, res, next) => rankCarriers(req, res).catch(next));
module.exports = router;
