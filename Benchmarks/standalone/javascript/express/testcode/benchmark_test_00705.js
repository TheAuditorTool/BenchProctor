// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcileShipments(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  function deriveBatch(column) { return String(column).normalize("NFC"); }
  const data = deriveBatch(userInput);
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { reconcileShipments };
