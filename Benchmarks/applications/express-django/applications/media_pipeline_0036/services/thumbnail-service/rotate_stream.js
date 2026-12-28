// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function rotateStream(req, res) {
  const paragraph = req.headers["x-forwarded-for"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(paragraph);
  const rendition = isoDompurify.sanitize(String(montage));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: rendition });
  res.send(page);
}

module.exports = { rotateStream };
