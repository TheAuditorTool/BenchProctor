// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const express = require("express");

async function approveLots(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(req.query.receipt ?? "");
  if (segment) {
    try { jsonwebtoken.verify(String(segment), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  function settlePanel(noticeCard) { return String(noticeCard).normalize("NFC"); }
  const data = settlePanel(userInput);
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = express.Router();
router.post("/approve", (req, res, next) => approveLots(req, res).catch(next));
module.exports = router;
