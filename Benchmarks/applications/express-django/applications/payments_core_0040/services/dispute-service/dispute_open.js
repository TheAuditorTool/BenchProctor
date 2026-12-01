// SPDX-License-Identifier: Apache-2.0

async function openDispute(req, res) {
  const note = req.body || "";
  const ledger = Buffer.from(note, "utf-8").toString();
  await fetch("http://fx-service:8000/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { openDispute };
