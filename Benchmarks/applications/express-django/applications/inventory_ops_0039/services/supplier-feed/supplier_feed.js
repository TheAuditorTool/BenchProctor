// SPDX-License-Identifier: Apache-2.0

async function pullSupplierFeed(req, res) {
  const snippet = req.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const backorder = parts.join(',');
  await fetch("http://reorder-service:8000/plan_reorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { pullSupplierFeed };
