// SPDX-License-Identifier: Apache-2.0

async function pullSupplierFeed(req, res) {
  const snippet = req.headers.accept || "";
  const trim = (v) => String(v).trim();
  const backorder = trim(snippet);
  await fetch("http://reorder-service:8000/plan_reorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { pullSupplierFeed };
