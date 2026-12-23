// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function assignDiscounts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const listing = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

const router = express.Router();
router.post("/assign", assignDiscounts);
module.exports = router;
