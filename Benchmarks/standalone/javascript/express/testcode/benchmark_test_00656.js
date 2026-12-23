// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function submitPledges(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", submitPledges);
module.exports = router;
