// SPDX-License-Identifier: Apache-2.0

async function inviteMember(req, res) {
  const note = req.body?.item?.value || "";
  const parts = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const summary = parts.join(',');
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
  res.json({ done: true });
}

module.exports = { inviteMember };
