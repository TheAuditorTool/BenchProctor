// SPDX-License-Identifier: Apache-2.0

async function runSettlement(req, res) {
  const subtitle = req.body || "";
  const remittance = String(subtitle).split(",").map((part) => part.trim()).join(",");
  await fetch("http://tax-calculator:8000/compute_tax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { runSettlement };
