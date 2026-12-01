// SPDX-License-Identifier: Apache-2.0

async function applyPromo(req, res) {
  const transcript = req.headers.host || "";
  const parts = [];
  for (const token of String(transcript).split(',')) { parts.push(token); }
  const backorder = parts.join(',');
  await fetch("http://checkout-gateway:8000/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ done: true });
}

module.exports = { applyPromo };
