// SPDX-License-Identifier: Apache-2.0

async function runDeploy(req, res) {
  const note = req.query.id || "";
  const footnote = decodeURIComponent(note);
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: footnote})});
  res.json({ done: true });
}

module.exports = { runDeploy };
