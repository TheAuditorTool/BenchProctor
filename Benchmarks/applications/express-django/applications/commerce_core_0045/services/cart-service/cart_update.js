// SPDX-License-Identifier: Apache-2.0

async function updateCart(req, res) {
  const heading = req.query.id || "";
  await fetch("http://pricing-service:8000/quote_price", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: heading})});
  res.json({ done: true });
}

module.exports = { updateCart };
