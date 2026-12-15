// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const express = require("express");

async function reserveRegistrations(req, res) {
  const userInput = req.body?.variables?.input || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  stream.Readable.from([String(data)]).pipe(crypto.createHash("sha256")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", reserveRegistrations);
module.exports = router;
