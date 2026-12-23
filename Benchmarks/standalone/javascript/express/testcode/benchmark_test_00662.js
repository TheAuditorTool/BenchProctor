// SPDX-License-Identifier: Apache-2.0

async function cancelVehicles(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const text = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
  const userInput = text.value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { cancelVehicles };
