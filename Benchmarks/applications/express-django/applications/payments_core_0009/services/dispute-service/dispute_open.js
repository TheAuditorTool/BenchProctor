// SPDX-License-Identifier: Apache-2.0

async function openDispute(req, res) {
  const headline = req.query.id || "";
  const _raw = headline;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { openDispute };
