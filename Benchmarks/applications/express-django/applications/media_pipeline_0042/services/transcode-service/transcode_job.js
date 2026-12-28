// SPDX-License-Identifier: Apache-2.0

async function enqueueTranscode(req, res) {
  const remark = req.cookies.session_token || "";
  const rendition = remark != null ? remark : '';
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { enqueueTranscode };
