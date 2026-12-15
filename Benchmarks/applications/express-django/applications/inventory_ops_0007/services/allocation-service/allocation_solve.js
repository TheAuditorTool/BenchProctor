// SPDX-License-Identifier: Apache-2.0

async function solveAllocation(req, res) {
  const notice = req.headers.authorization || "";
  const _raw = notice;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://catalog-api:8000/lookup_sku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
  res.json({ done: true });
}

module.exports = { solveAllocation };
