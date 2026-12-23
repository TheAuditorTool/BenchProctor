// SPDX-License-Identifier: Apache-2.0

async function computeTax(req, res) {
  const subject = req.query.id || "";
  const [arrears] = String(subject).split(',');
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ done: true });
}

module.exports = { computeTax };
