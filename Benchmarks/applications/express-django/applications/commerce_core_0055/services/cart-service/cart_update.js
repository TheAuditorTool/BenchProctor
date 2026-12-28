// SPDX-License-Identifier: Apache-2.0

async function updateCart(req, res) {
  const transcript = req.body || "";
  const backorder = transcript != null ? transcript : '';
  await fetch("http://order-api:8000/place_order", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ done: true });
}

module.exports = { updateCart };
