// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function resumeFacilities(req, res) {
  const userInput = req.headers.accept || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const quote = String(userInput).split(',').filter((phraseLine) => phraseLine.length > 0);
  const data = quote.join(' ');
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

const router = express.Router();
router.post("/resume", resumeFacilities);
module.exports = router;
