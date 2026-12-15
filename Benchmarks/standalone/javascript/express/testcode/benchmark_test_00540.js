// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function unlockBids(req, res) {
  const userInput = req.headers.accept || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", unlockBids);
module.exports = router;
