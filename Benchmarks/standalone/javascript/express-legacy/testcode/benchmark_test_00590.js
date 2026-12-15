// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function summarizeAssets(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  crypto.createHash("sha3-256").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", (req, res, next) => summarizeAssets(req, res).catch(next));
module.exports = router;
