// SPDX-License-Identifier: Apache-2.0

async function runSettlement(req, res) {
  const citation = (req && req.file && req.file.originalname) || "";
  const payload = { get value() { return citation; } };
  const remittance = payload.value;
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { runSettlement };
