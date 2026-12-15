// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function mergeLoans(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  Object.assign(req.session, { data: String(processed), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", (req, res, next) => mergeLoans(req, res).catch(next));
module.exports = router;
