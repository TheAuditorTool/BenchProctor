// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");
const express = require("express");

async function estimateEstimates(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((quote) => quote.trim()).join(",");
  const panelGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!panelGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const content = panelGroup.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + content + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

const router = express.Router();
router.post("/estimate", estimateEstimates);
module.exports = router;
