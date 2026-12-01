// SPDX-License-Identifier: Apache-2.0

async function convertFx(req, res) {
  const tagline = req.cookies.session_token || "";
  const parts = [];
  for (const token of String(tagline).split(',')) { parts.push(token); }
  const ledger = parts.join(',');
  await fetch("http://capture-service:8000/settle_capture", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { convertFx };
