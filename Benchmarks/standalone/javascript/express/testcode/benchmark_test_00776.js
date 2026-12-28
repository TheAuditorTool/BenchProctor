// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const express = require("express");

async function detailTerms(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const snapshot = String(userInput);
  let data;
  switch (snapshot.startsWith('{') ? 'json' : 'text') {
    case 'json': data = snapshot.normalize('NFC'); break;
    default: data = snapshot; break;
  }
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/detail", detailTerms);
module.exports = router;
