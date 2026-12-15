// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const stream = require("node:stream");
const express = require("express");

async function trackInspections(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", trackInspections);
module.exports = router;
