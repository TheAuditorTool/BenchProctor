// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function compactManifest(req, res) {
  const synopsis = req.headers.accept || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const [handshake] = String(synopsis).split(',');
  const note = renderMarkdown(handshake);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: note });
  res.send(page);
}

module.exports = { compactManifest };
