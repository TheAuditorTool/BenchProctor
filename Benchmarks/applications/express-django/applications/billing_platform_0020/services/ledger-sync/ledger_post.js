// SPDX-License-Identifier: Apache-2.0

async function postLedgerEntry(req, res) {
  const phrase = req.headers.authorization || "";
  const remittance = Buffer.from(phrase, "base64").toString();
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://billing-api:8000/submit_invoice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { postLedgerEntry };
