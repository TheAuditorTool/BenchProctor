// SPDX-License-Identifier: Apache-2.0

async function authorizePayment(req, res) {
  const notice = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const chunks = [];
  chunks.push(String(notice));
  const remittance = chunks.join("");
  await fetch("http://wallet-store:8000/credit_wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ done: true });
}

module.exports = { authorizePayment };
