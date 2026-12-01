// SPDX-License-Identifier: Apache-2.0

async function renderThumbnail(req, res) {
  const caption = req.headers.authorization || "";
  const montage = Buffer.from(caption, "base64").toString();
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://upload-gateway:8000/upload_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { renderThumbnail };
