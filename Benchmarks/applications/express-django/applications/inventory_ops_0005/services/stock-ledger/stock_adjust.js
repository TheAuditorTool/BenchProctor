// SPDX-License-Identifier: Apache-2.0

async function adjustStock(req, res) {
  const remark = req.body?.payload || "";
  const restock = String(remark).replace(/\u0000/g, "");
  await fetch("http://warehouse-sync:8000/sync_warehouse", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { adjustStock };
