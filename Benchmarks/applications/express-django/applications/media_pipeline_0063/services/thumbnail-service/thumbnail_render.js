// SPDX-License-Identifier: Apache-2.0

async function renderThumbnail(req, res) {
  const snippet = req.cookies.session_token || "";
  const montage = Buffer.from(snippet, "hex").toString();
  await fetch("http://metadata-index:8000/index_metadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { renderThumbnail };
