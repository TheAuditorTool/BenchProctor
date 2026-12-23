// SPDX-License-Identifier: Apache-2.0

async function adjustStock(req, res) {
  const snippet = req.headers.referer || "";
  const restock = String(snippet).split(/[ \t]+/).join(" ");
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { adjustStock };
