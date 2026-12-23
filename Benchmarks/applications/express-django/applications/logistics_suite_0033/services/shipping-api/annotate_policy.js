// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function annotatePolicy(req, res) {
  const excerpt = req.params.id || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const trim = (v) => String(v).trim();
  const consignment = trim(excerpt);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
  res.send(page);
}

module.exports = { annotatePolicy };
