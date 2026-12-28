// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function formatProfile(req, res) {
  const passage = req.headers["user-agent"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const _raw = passage;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const caption = renderMarkdown(persona);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: caption });
  res.send(page);
}

module.exports = { formatProfile };
