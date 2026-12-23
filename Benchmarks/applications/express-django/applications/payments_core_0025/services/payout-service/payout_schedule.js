// SPDX-License-Identifier: Apache-2.0

async function schedulePayout(req, res) {
  const headline = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const chunks = [];
  chunks.push(String(headline));
  const ledger = chunks.join("");
  await fetch("http://fx-service:8000/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { schedulePayout };
