// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const express = require("express");

async function rankChannels(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(",").map((listingStrip) => listingStrip.trim()).join(",");
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/rank", (req, res, next) => rankChannels(req, res).catch(next));
module.exports = router;
