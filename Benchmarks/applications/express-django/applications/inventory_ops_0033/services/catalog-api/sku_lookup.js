// SPDX-License-Identifier: Apache-2.0

async function lookupSku(req, res) {
  const citation = req.body || "";
  const [backorder] = String(citation).split(',');
  await fetch("http://supplier-feed:8000/pull_supplier_feed", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { lookupSku };
