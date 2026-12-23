// SPDX-License-Identifier: Apache-2.0

async function capturePayment(req, res) {
  const paragraph = req.params.id || "";
  const arrears = paragraph != null ? paragraph : '';
  await fetch("http://ledger-sync:8000/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ done: true });
}

module.exports = { capturePayment };
