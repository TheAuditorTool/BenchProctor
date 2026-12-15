// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const express = require("express");

async function restoreTransfers(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  stream.Readable.from([String(data)]).pipe(crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreTransfers(req, res).catch(next));
module.exports = router;
