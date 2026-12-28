// SPDX-License-Identifier: Apache-2.0

async function capturePayment(req, res) {
  const citation = req.body || "";
  const parts = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const dunning = parts.join(',');
  await fetch("http://statement-export:8000/build_statement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ done: true });
}

module.exports = { capturePayment };
