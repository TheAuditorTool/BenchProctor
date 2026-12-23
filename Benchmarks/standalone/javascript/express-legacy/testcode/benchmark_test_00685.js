// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");
const express = require("express");

async function lockAgreements(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = new Map([["value", String(userInput)]]);
  const data = summary.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

const router = express.Router();
router.post("/lock", (req, res, next) => lockAgreements(req, res).catch(next));
module.exports = router;
