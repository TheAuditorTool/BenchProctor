// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function unlockBranches(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sample = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.runInNewContext(String(sample), { Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockBranches(req, res).catch(next));
module.exports = router;
