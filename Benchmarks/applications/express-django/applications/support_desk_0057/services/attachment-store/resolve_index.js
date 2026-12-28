// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function resolveIndex(req, res) {
  const note = req.headers["user-agent"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const _raw = note;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  const inquiry = renderMarkdown(grievance);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
  res.send(page);
}

module.exports = { resolveIndex };
