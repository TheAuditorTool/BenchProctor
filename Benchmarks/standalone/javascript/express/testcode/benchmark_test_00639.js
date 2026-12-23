// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const express = require("express");

async function lockItineraries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", paragraph);
  function arrangeSheet(portionField) { return String(portionField).normalize("NFC"); }
  const data = arrangeSheet(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock", lockItineraries);
module.exports = router;
