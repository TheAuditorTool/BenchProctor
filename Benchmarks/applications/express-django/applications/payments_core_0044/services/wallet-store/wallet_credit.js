// SPDX-License-Identifier: Apache-2.0

async function creditWallet(req, res) {
  const heading = req.body.payload || "";
  const _raw = heading;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { creditWallet };
