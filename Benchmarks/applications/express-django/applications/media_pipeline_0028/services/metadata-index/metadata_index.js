// SPDX-License-Identifier: Apache-2.0

async function indexMetadata(req, res) {
  const citation = req.body?.field || "";
  const rendition = [String(citation), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://caption-service:8000/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ done: true });
}

module.exports = { indexMetadata };
