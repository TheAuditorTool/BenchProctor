// SPDX-License-Identifier: Apache-2.0

async function rollDigest(req, res) {
  const summary = req.params.id || "";
  const trim = (v) => String(v).trim();
  const bulletin = trim(summary);
  await fetch("http://delivery-service:8000/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { rollDigest };
