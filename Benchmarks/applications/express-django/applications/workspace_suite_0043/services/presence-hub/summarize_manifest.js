// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");

async function summarizeManifest(req, res) {
  const note = req.headers["x-custom-header"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const footnote = String(note).replace(/\u0000/g, "");
  const phrase = sanitizeHtml(footnote);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(phrase)) });
  res.send(page);
}

module.exports = { summarizeManifest };
