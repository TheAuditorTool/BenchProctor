// SPDX-License-Identifier: Apache-2.0

async function issueRefund(req, res) {
  const wording = req.body?.item?.value || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(wording);
  await fetch("http://ledger-sync:8000/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { issueRefund };
