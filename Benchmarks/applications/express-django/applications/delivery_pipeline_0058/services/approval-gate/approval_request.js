// SPDX-License-Identifier: Apache-2.0

async function requestApproval(req, res) {
  const footnote = req.query.id || "";
  const summary = footnote != null ? footnote : '';
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ done: true });
}

module.exports = { requestApproval };
