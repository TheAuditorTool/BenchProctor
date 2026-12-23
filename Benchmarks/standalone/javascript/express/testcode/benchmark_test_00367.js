// SPDX-License-Identifier: Apache-2.0

async function reschedulePayments(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const listing = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listing);
  const userInput = listing.value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = reschedulePayments;
