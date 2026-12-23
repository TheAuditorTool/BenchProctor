// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function restoreReceipts(req, res) {
  const userInput = req.headers.authorization || "";
  const themeParam = String(req.query.theme ?? "light");
  res.append("Set-Cookie", "theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const data = Buffer.from(userInput, "base64").toString();
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreReceipts(req, res).catch(next));
module.exports = router;
