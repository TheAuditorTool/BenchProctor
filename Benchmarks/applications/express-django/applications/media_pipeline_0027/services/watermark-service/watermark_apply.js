// SPDX-License-Identifier: Apache-2.0

async function applyWatermark(req, res) {
  const subject = req.params.id || "";
  let montage;
  try { montage = JSON.parse(subject).value || subject; }
  catch (e) { montage = subject; }
  await fetch("http://caption-service:8000/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { applyWatermark };
