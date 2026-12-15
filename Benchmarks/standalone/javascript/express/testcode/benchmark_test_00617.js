// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const express = require("express");

async function listExpenses(req, res) {
  const userInput = req.body?.variables?.input || "";
  stream.Readable.from([String(userInput)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/list", listExpenses);
module.exports = router;
