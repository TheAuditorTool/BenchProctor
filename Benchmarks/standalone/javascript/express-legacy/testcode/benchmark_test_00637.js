// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const joi = require("joi");
const express = require("express");

async function pinFleets(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const voucherParam = String(req.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Voucher", "verified");
  }
  const record = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = record.value;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = express.Router();
router.post("/pin", (req, res, next) => pinFleets(req, res).catch(next));
module.exports = router;
