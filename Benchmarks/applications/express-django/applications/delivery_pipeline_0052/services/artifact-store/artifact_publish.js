// SPDX-License-Identifier: Apache-2.0

async function publishArtifact(req, res) {
  const synopsis = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const citation = tokens.join(' ');
  await fetch("http://deploy-service:8000/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
  res.json({ done: true });
}

module.exports = { publishArtifact };
