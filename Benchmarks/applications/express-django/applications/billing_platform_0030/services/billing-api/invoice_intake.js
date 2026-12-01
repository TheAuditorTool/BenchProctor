// SPDX-License-Identifier: Apache-2.0

async function submitInvoice(req, res) {
  const snippet = req.body?.field || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const arrears = tokens.join(' ');
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ done: true });
}

module.exports = { submitInvoice };
