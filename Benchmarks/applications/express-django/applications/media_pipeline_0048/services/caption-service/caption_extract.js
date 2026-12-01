// SPDX-License-Identifier: Apache-2.0

async function extractCaption(req, res) {
  const subject = req.headers["user-agent"] || "";
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { extractCaption };
