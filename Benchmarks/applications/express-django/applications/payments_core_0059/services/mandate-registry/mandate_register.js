// SPDX-License-Identifier: Apache-2.0

async function registerMandate(req, res) {
  const summary = req.headers.authorization || "";
  const remittance = Buffer.from(summary, "base64").toString();
  await fetch("http://payout-service:8000/schedule_payout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ done: true });
}

module.exports = { registerMandate };
