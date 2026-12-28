// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const express = require("express");

async function lockRentals(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const settleRecord = (panel) => String(panel).trim();
  const data = settleRecord(userInput);
  const tokenParts = String(data).split(".");
  const columnPart = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const strip = path.basename(String(columnPart.kid || ""));
  let fragmentCard = "";
  try { fragmentCard = fs.readFileSync("/etc/app/keys/" + strip + ".pub", "utf8"); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const noteUnit = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fragmentCard, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!noteUnit) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = express.Router();
router.post("/lock", (req, res, next) => lockRentals(req, res).catch(next));
module.exports = router;
