// SPDX-License-Identifier: Apache-2.0

async function promoteCanary(req, res) {
  const citation = req.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const memo = normalize(citation);
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: memo})});
  res.json({ done: true });
}

module.exports = { promoteCanary };
