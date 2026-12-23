// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function extendPayouts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", extendPayouts);
module.exports = router;
