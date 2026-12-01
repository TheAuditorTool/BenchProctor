// SPDX-License-Identifier: Apache-2.0

async function uploadAsset(req, res) {
  const citation = req.body?.payload || "";
  const montage = `${citation}`;
  await fetch("http://metadata-index:8000/index_metadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { uploadAsset };
