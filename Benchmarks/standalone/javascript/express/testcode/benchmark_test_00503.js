// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function reserveAccounts(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = String(userInput).replace(/\u0000/g, "");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", reserveAccounts);
module.exports = router;
