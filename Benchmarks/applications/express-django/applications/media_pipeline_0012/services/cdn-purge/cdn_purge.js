// SPDX-License-Identifier: Apache-2.0

async function purgeCdn(req, res) {
  const passage = req.headers["x-custom-header"] || "";
  const rendition = passage != null ? passage : '';
  await fetch("http://stream-packager:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { purgeCdn };
