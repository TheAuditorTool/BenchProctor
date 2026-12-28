// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function lockWorkorders(req, res) {
  const userInput = req.body.multipart_field || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock", (req, res, next) => lockWorkorders(req, res).catch(next));
module.exports = router;
