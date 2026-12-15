// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function rateTickets(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/rate", rateTickets);
module.exports = router;
