// SPDX-License-Identifier: Apache-2.0

async function streamActivity(req, res) {
  const snippet = req.headers["x-forwarded-host"] || "";
  const [note] = String(snippet).split(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: note})});
  res.json({ done: true });
}

module.exports = { streamActivity };
