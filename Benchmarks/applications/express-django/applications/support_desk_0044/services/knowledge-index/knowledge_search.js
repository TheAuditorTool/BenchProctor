// SPDX-License-Identifier: Apache-2.0

async function searchKnowledge(req, res) {
  const citation = req.body || "";
  const grievance = citation != null ? citation : '';
  await fetch("http://macro-service:8000/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { searchKnowledge };
