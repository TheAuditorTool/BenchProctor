// SPDX-License-Identifier: Apache-2.0

async function indexMetadata(req, res) {
  const quotation = req.body || "";
  const montage = Buffer.from(quotation, "utf-8").toString();
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { indexMetadata };
