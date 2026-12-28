// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function pruneThreshold(req, res) {
  const headline = req.headers["user-agent"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const trim = (v) => String(v).trim();
  const bulletin = trim(headline);
  const excerpt = isoDompurify.sanitize(String(marked.parse(String(bulletin))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(excerpt)) });
  res.send(page);
}

module.exports = { pruneThreshold };
