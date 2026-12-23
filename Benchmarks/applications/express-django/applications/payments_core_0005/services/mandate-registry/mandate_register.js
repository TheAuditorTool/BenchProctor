// SPDX-License-Identifier: Apache-2.0

async function registerMandate(req, res) {
  const transcript = req.headers["user-agent"] || "";
  const disbursement = String(transcript).replace(/\u0000/g, "");
  await fetch("http://wallet-store:8000/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ done: true });
}

module.exports = { registerMandate };
