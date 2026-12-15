// SPDX-License-Identifier: Apache-2.0

async function indexMetadata(req, res) {
  const note = req.headers.referer || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
  const montage = options.value;
  await fetch("http://stream-packager:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ done: true });
}

module.exports = { indexMetadata };
