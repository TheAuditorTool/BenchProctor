// SPDX-License-Identifier: Apache-2.0

async function creditWallet(req, res) {
  const remark = req.query.id || "";
  const text = String(remark);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const remittance = collected.join('');
  await fetch("http://mandate-registry:8000/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ done: true });
}

module.exports = { creditWallet };
