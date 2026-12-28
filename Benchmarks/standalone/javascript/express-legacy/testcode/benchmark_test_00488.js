// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const express = require("express");

async function publishSuppliers(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const subject = String(userInput).split(',').filter((itemExtent) => itemExtent.length > 0);
  const data = subject.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishSuppliers(req, res).catch(next));
module.exports = router;
