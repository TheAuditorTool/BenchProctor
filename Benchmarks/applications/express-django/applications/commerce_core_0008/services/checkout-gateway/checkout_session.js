// SPDX-License-Identifier: Apache-2.0

async function startCheckout(req, res) {
  const snippet = req.body || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const voucher = parts.join(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://returns-service:8000/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ done: true });
}

module.exports = { startCheckout };
