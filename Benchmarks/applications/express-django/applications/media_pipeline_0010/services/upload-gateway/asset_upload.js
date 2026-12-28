// SPDX-License-Identifier: Apache-2.0

async function uploadAsset(req, res) {
  const phrase = req.body || "";
  const text = String(phrase);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const rendition = collected.join('');
  await fetch("http://caption-service:8000/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { uploadAsset };
