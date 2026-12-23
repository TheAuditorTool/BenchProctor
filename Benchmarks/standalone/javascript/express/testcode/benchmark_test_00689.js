// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const express = require("express");

async function extendRegistrations(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", extendRegistrations);
module.exports = router;
