// SPDX-License-Identifier: Apache-2.0

async function publishArtifact(req, res) {
  const heading = req.body || "";
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const transcript = parts.join(',');
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: transcript})});
  res.json({ done: true });
}

module.exports = { publishArtifact };
