// SPDX-License-Identifier: Apache-2.0

async function enqueueTranscode(req, res) {
  const remark = req.headers["x-forwarded-host"] || "";
  const [montage] = String(remark).split(',');
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { enqueueTranscode };
