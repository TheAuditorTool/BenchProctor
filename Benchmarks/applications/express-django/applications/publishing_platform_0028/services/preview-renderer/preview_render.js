// SPDX-License-Identifier: Apache-2.0

async function renderPreview(req, res) {
  const phrase = req.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const byline = parts.join(',');
  await fetch("http://revision-store:8000/save_revision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { renderPreview };
