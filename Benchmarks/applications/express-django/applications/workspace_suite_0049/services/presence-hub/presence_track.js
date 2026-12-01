// SPDX-License-Identifier: Apache-2.0

async function trackPresence(req, res) {
  const synopsis = req.body?.payload || "";
  const transcript = `${synopsis}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://member-directory:8000/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: transcript})});
  res.json({ done: true });
}

module.exports = { trackPresence };
