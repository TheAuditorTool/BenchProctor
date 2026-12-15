// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function holdRewards(req, res) {
  const userInput = req.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/hold/:id", holdRewards);
module.exports = router;
