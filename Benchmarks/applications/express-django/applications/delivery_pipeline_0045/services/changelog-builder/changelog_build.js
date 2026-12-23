// SPDX-License-Identifier: Apache-2.0

async function buildChangelog(req, res) {
  const paragraph = req.query.id || "";
  const tagline = String(paragraph).split(/[ \t]+/).join(" ");
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
  res.json({ done: true });
}

module.exports = { buildChangelog };
