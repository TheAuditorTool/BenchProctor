// SPDX-License-Identifier: Apache-2.0

async function pollTracking(req, res) {
  const caption = req.query.id || "";
  const _raw = caption;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://shipping-api:8000/quote_shipment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { pollTracking };
