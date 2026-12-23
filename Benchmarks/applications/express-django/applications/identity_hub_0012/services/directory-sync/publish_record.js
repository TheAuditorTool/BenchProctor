// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

async function publishRecord(req, res) {
  const passage = req.params.id || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const persona = nodeUtil.format("%s", passage);
  const summary = isoDompurify.sanitize(String(persona));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
  res.send(page);
}

module.exports = { publishRecord };
