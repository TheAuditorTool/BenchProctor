// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");

async function exportSession(req, res) {
  const subtitle = req.headers.accept || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const persona = nodeUtil.format("%s", subtitle);
  const excerpt = sanitizeHtml(persona);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: excerpt });
  res.send(page);
}

module.exports = { exportSession };
