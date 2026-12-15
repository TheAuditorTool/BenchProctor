// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function formatReport(req, res) {
  const transcript = req.headers.accept || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const parts = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const persona = parts.join(',');
  const handshake = isoDompurify.sanitize(String(marked.parse(String(persona))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
  res.send(page);
}

module.exports = { formatReport };
