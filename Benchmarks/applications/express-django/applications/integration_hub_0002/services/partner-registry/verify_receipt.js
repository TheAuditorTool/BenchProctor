// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function verifyReceipt(req, res) {
  const phrase = req.body || "";
  const parts = [];
  for (const token of String(phrase).split(',')) { parts.push(token); }
  const handshake = parts.join(',');
  const _clean = isoDompurify.sanitize(handshake);
  const blurb = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: blurb });
  res.send(page);
}

module.exports = { verifyReceipt };
