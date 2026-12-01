// SPDX-License-Identifier: Apache-2.0

async function inviteMember(req, res) {
  const heading = process.env.WORKSPACE_INPUT_0020 || "";
  const parts = [];
  for (const token of String(heading).split(',')) { parts.push(token); }
  const excerpt = parts.join(',');
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: excerpt})});
  res.json({ done: true });
}

module.exports = { inviteMember };
