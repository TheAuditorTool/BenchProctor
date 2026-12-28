// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function finalizeChannels(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  res.writeHead(200, { "Set-Cookie": "__Host-sid=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { finalizeChannels };
