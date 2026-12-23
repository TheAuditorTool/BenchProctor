// SPDX-License-Identifier: Apache-2.0

async function inviteMember(req, res) {
  const caption = req.body || "";
  const text = String(caption);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const synopsis = collected.join('');
  await fetch("http://comment-service:8000/post_comment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: synopsis})});
  res.json({ done: true });
}

module.exports = { inviteMember };
