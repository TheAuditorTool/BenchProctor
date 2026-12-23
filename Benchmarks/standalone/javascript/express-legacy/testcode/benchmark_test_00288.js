// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const express = require("express");

async function activateSurveys(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const receiptParam = String(req.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const text = userInput;
  const data = (text && text.length > 0) ? text : 'default';
  const tokenParts = String(data).split(".");
  const stripColumn = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const memo = path.basename(String(stripColumn.kid || ""));
  let tile = "";
  try { tile = fs.readFileSync("/etc/app/keys/" + memo + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const notice = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(tile, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!notice) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = express.Router();
router.post("/activate/:id", (req, res, next) => activateSurveys(req, res).catch(next));
module.exports = router;
