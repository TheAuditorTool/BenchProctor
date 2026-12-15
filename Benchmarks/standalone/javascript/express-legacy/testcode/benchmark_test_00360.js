// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function finalizeCoupons(req, res) {
  const userInput = req.headers.origin || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _desKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", _desKey, null).update(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizeCoupons(req, res).catch(next));
module.exports = router;
