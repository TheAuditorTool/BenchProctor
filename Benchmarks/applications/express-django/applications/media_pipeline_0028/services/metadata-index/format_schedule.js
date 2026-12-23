// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function formatSchedule(req, res) {
  const citation = req.headers["user-agent"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const rendition = lines.join("\n");
  const montage = renderMarkdown(rendition);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}

module.exports = { formatSchedule };
