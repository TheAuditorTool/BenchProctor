// SPDX-License-Identifier: Apache-2.0

async function placeOrder(req, res) {
  const transcript = req.body.field || "";
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  await fetch("http://cart-service:8000/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ done: true });
}

module.exports = { placeOrder };
