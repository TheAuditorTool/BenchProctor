// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const ldapjs = require("ldapjs");
const zod = require("zod");
const express = require("express");

async function restorePlans(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const content = zod.z.string().safeParse(requestValue);
  const userInput = content.success ? content.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const sheetLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!sheetLeaf.success) { res.status(400).json({error:"invalid"}); return; }
  const chunk = sheetLeaf.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + chunk + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", (req, res, next) => restorePlans(req, res).catch(next));
module.exports = router;
