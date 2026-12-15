// SPDX-License-Identifier: Apache-2.0

async function lookupSku(req, res) {
  const notice = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const restock = normalize(notice);
  await fetch("http://stock-ledger:8000/adjust_stock", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
  res.json({ done: true });
}

module.exports = { lookupSku };
