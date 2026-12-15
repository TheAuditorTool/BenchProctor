// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function resumeVehicles(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = `${userInput}`;
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

const router = express.Router();
router.post("/resume", resumeVehicles);
module.exports = router;
