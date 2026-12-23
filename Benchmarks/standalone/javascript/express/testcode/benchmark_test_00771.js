// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function tallyQuotes(req, res) {
  const userInput = req.body?.field || "";
  const data = String(userInput).split(",").map((portion) => portion.trim()).join(",");
  const passageEntry = parseFloat(String(data));
  vm.runInThisContext(String(passageEntry));
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", tallyQuotes);
module.exports = router;
