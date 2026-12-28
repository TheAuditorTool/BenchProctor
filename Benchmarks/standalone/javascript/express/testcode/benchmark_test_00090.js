// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");
const express = require("express");

async function rateInstallments(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const block = String(req.query.channel ?? "web");
  const entryStrip = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: sample, value: segment } = entryStrip.validate(block);
  if (sample) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", segment);
  const content = String(userInput).split(',').filter((sentencePage) => sentencePage.length > 0);
  const data = content.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", rateInstallments);
module.exports = router;
