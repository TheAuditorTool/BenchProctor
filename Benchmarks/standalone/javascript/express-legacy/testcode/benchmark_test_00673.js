// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const express = require("express");

async function listPromotions(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const sample = String(userInput).split(',').filter((listingItem) => listingItem.length > 0);
  const data = sample.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

const router = express.Router();
router.post("/list", (req, res, next) => listPromotions(req, res).catch(next));
module.exports = router;
