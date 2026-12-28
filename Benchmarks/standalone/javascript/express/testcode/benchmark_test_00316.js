// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const express = require("express");

async function detailTransfers(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const segment = String(userInput);
  let data;
  switch (segment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = segment.normalize('NFC'); break;
    default: data = segment; break;
  }
  stream.Readable.from([String(data)]).pipe(crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/detail", detailTransfers);
module.exports = router;
