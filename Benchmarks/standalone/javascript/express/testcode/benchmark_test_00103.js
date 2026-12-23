// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");
const express = require("express");

async function submitBudgets(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function arrangeBatch(remark) { return String(remark).normalize("NFC"); }
  const data = arrangeBatch(userInput);
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = express.Router();
router.post("/submit", submitBudgets);
module.exports = router;
