// SPDX-License-Identifier: Apache-2.0

async function lookupSku(req, res) {
  const transcript = req.body.payload || "";
  const _raw = transcript;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { lookupSku };
