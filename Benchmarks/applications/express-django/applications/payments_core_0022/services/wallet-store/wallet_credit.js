// SPDX-License-Identifier: Apache-2.0

async function creditWallet(req, res) {
  const subject = req.body || "";
  const text = String(subject);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const ledger = collected.join('');
  await fetch("http://dispute-service:8000/open_dispute", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ done: true });
}

module.exports = { creditWallet };
