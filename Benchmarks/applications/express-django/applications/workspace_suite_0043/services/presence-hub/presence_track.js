// SPDX-License-Identifier: Apache-2.0

async function trackPresence(req, res) {
  const note = process.env.WORKSPACE_INPUT_0043 || "";
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const footnote = tokens.join(' ');
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ done: true });
}

module.exports = { trackPresence };
