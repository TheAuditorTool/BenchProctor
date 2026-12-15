// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function pinProducts(req, res) {
  const userInput = req.params.id || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/pin/:id", pinProducts);
module.exports = router;
