// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function extendLoans(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/extend", extendLoans);
module.exports = router;
