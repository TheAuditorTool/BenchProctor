// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function exportProfile(req, res) {
  const notice = req.headers.referer || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const addendum = decodeURIComponent(notice);
  const byline = isoDompurify.sanitize(String(marked.parse(String(addendum))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
  res.send(page);
}

module.exports = { exportProfile };
