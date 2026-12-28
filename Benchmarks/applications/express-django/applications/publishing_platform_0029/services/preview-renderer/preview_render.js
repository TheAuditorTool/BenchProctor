// SPDX-License-Identifier: Apache-2.0

async function renderPreview(req, res) {
  const tagline = req.body?.multipart_field || "";
  const _input = String(tagline);
  let byline;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': byline = _input.normalize('NFC'); break;
    default: byline = _input; break;
  }
  await fetch("http://editorial-workflow:8000/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { renderPreview };
