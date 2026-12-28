// SPDX-License-Identifier: Apache-2.0

async function openDispute(req, res) {
  const wording = req.body?.item?.value || "";
  const _raw = wording;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://payout-service:8000/schedule_payout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { openDispute };
