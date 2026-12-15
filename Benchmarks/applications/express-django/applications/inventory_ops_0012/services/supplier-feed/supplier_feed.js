// SPDX-License-Identifier: Apache-2.0

async function pullSupplierFeed(req, res) {
  const phrase = req.body?.item?.value || "";
  const [backorder] = String(phrase).split(',');
  await fetch("http://catalog-api:8000/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { pullSupplierFeed };
