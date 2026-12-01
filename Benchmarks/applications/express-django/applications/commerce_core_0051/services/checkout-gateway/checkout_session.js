// SPDX-License-Identifier: Apache-2.0

async function startCheckout(req, res) {
  const summary = req.query.id || "";
  const parts = [];
  for (const token of String(summary).split(',')) { parts.push(token); }
  const voucher = parts.join(',');
  await fetch("http://promo-service:8000/apply_promo", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ done: true });
}

module.exports = { startCheckout };
