// SPDX-License-Identifier: Apache-2.0

async function convertFx(req, res) {
  const tagline = req.headers.origin || "";
  const _input = String(tagline);
  let disbursement;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': disbursement = _input.normalize('NFC'); break;
    default: disbursement = _input; break;
  }
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ done: true });
}

module.exports = { convertFx };
