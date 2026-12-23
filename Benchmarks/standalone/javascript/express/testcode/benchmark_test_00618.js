// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function activateDeliveries(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = `${userInput}`;
  const snapshot = parseFloat(String(data));
  process.stderr.write("user action: " + String(snapshot) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/activate", activateDeliveries);
module.exports = router;
