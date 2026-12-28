// SPDX-License-Identifier: Apache-2.0

async function storeAttachment(req, res) {
  const note = req.body?.variables?.input || "";
  const text = String(note);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance = collected.join('');
  await fetch("http://macro-service:8000/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { storeAttachment };
