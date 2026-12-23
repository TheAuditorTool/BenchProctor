// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function notifyTimesheets(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  function extendLine(listing) { return String(listing).normalize("NFC"); }
  const data = extendLine(userInput);
  res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

const router = express.Router();
router.post("/notify", notifyTimesheets);
module.exports = router;
