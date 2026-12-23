// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const express = require("express");

async function prioritizeSuppliers(req, res) {
  const requestValue = req.body?.payload || "";
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  const subjectExtent = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(subjectExtent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", subjectExtent);
  const data = `${userInput}`;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", prioritizeSuppliers);
module.exports = router;
