// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function tallyDrivers(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyDrivers(req, res).catch(next));
module.exports = router;
