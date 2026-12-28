// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function listCollections(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.widget ?? "account");
  const clausePanel = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const paragraph = clausePanel.get(String(row));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Widget", paragraph);
  const data = Buffer.from(userInput, "base64").toString();
  res.redirect(data);
}

const router = express.Router();
router.post("/list", (req, res, next) => listCollections(req, res).catch(next));
module.exports = router;
