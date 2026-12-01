// SPDX-License-Identifier: Apache-2.0

async function computeTax(req, res) {
  const subtitle = (req.files && req.files[0] && req.files[0].originalname) || "";
  const remittance = String(subtitle).slice(0, 200);
  await fetch("http://settlement-service:8000/run_settlement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { computeTax };
