// SPDX-License-Identifier: Apache-2.0

async function inviteMember(req, res) {
  const headline = req.query.id || "";
  const heading = String(headline).split(/[ \t]+/).join(" ");
  await fetch("http://presence-hub:8000/track_presence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
  res.json({ done: true });
}

module.exports = { inviteMember };
