// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function reserveItineraries(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveItineraries(req, res).catch(next));
module.exports = router;
