// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reassignLessons(req, res) {
  const userInput = req.body || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

const router = express.Router();
router.post("/reassign", reassignLessons);
module.exports = router;
