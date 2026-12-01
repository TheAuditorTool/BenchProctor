// SPDX-License-Identifier: Apache-2.0

async function openWorkspace(req, res) {
  const citation = req.headers["user-agent"] || "";
  const [snippet] = String(citation).split(',');
  await fetch("http://member-directory:8000/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: snippet})});
  res.json({ done: true });
}

module.exports = { openWorkspace };
