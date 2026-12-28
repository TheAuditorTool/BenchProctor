// SPDX-License-Identifier: Apache-2.0

async function renderThumbnail(req, res) {
  const paragraph = (req.body.item && req.body.item.value) || "";
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const montage = tokens.join(' ');
  await fetch("http://upload-gateway:8000/upload_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { renderThumbnail };
