// SPDX-License-Identifier: Apache-2.0

async function sendDunningNotice(req, res) {
  const footnote = (req.body.item && req.body.item.value) || "";
  const remittance = /^([\s\S]*)$/.exec(String(footnote))[1];
  await fetch("http://ledger-sync:8000/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { sendDunningNotice };
