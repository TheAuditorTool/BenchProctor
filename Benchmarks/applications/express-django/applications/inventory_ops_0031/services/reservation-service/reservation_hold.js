// SPDX-License-Identifier: Apache-2.0

async function holdReservation(req, res) {
  const summary = req.body || "";
  const restock = Buffer.from(summary, "base64").toString();
  await fetch("http://catalog-api:8000/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { holdReservation };
