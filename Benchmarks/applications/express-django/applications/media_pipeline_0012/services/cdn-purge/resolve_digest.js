// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function resolveDigest(req, res) {
  const passage = req.body || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value) { return String(value).normalize("NFC"); }
  const rendition = normalize(passage);
  const montage = isoDompurify.sanitize(String(rendition));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}

module.exports = { resolveDigest };
