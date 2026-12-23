// SPDX-License-Identifier: Apache-2.0

async function applyTemplate(req, res) {
  const blurb = req.body.payload || "";
  const chunks = [];
  chunks.push(String(blurb));
  const wording = chunks.join("");
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: wording})});
  res.json({ done: true });
}

module.exports = { applyTemplate };
