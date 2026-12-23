// SPDX-License-Identifier: Apache-2.0

async function buildChangelog(req, res) {
  const caption = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: caption})});
  res.json({ done: true });
}

module.exports = { buildChangelog };
