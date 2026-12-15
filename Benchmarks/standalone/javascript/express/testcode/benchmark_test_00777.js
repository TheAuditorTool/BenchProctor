// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function finalizeTickets(req, res) {
  const userInput = req.headers.host || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

const router = express.Router();
router.post("/finalize", finalizeTickets);
module.exports = router;
