// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function batchDonations(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const passage = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = passage;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

const router = express.Router();
router.post("/batch", batchDonations);
module.exports = router;
