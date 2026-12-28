// SPDX-License-Identifier: Apache-2.0

async function postLedgerEntry(req, res) {
  const paragraph = req.body || "";
  const trim = (v) => String(v).trim();
  const remittance = trim(paragraph);
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { postLedgerEntry };
