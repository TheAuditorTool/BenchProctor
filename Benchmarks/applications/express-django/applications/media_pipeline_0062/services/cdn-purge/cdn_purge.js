// SPDX-License-Identifier: Apache-2.0

async function purgeCdn(req, res) {
  const passage = req.body || "";
  const [rendition] = String(passage).split(',');
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { purgeCdn };
