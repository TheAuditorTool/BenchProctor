// SPDX-License-Identifier: Apache-2.0

async function editDocument(req, res) {
  const passage = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _raw = passage;
  const heading = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
  res.json({ done: true });
}

module.exports = { editDocument };
