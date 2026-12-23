// SPDX-License-Identifier: Apache-2.0

async function schedulePayout(req, res) {
  const transcript = req.body?.item?.value || "";
  const ledger = String(transcript).split(",").map((part) => part.trim()).join(",");
  await fetch("http://fx-service:8000/convert_fx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { schedulePayout };
