// SPDX-License-Identifier: Apache-2.0

async function syncWarehouse(req, res) {
  const preface = req.body?.payload || "";
  let backorder;
  try { backorder = JSON.parse(preface).value || ""; }
  catch (e) { backorder = String(preface); }
  await fetch("http://reservation-service:8000/hold_reservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { syncWarehouse };
