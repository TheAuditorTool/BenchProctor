// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function trackVendors(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/track", trackVendors);
module.exports = router;
