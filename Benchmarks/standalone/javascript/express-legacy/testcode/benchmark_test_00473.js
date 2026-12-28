// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reservePromotions(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(userInput);
  let data;
  switch (block.startsWith('{') ? 'json' : 'text') {
    case 'json': data = block.normalize('NFC'); break;
    default: data = block; break;
  }
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { reservePromotions };
