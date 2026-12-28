// SPDX-License-Identifier: Apache-2.0

async function renderThumbnail(req, res) {
  const tagline = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const rendition = String(tagline).replace(/\u0000/g, "");
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { renderThumbnail };
