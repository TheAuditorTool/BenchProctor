// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const zod = require("zod");
const express = require("express");

async function settleCarriers(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/settle", settleCarriers);
module.exports = router;
