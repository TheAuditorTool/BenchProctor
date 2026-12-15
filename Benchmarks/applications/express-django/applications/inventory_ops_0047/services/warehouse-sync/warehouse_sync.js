// SPDX-License-Identifier: Apache-2.0

async function syncWarehouse(req, res) {
  const blurb = req.headers.host || "";
  const received = { value: String(blurb), receivedAt: Date.now() };
  const { value: restock } = received;
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { syncWarehouse };
