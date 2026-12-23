// SPDX-License-Identifier: Apache-2.0

async function applyWatermark(req, res) {
  const phrase = req.headers.accept || "";
  const montage = String(phrase).split(/[ \t]+/).join(" ");
  await fetch("http://caption-service:8000/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { applyWatermark };
