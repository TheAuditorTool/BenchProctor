// SPDX-License-Identifier: Apache-2.0

async function publishArtifact(req, res) {
  const caption = req.query.id || "";
  const _raw = caption;
  const subject = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
  res.json({ done: true });
}

module.exports = { publishArtifact };
