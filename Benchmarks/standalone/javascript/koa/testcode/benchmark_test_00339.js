// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");

const resumeEnrollments = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const listing = String(ctx.query.subtitle ?? "");
  if (listing) {
    const snapshotEntry = isoDompurify.sanitize(String(listing));
    ctx.body = "<p>" + snapshotEntry + "</p>"; return;
  }
  const data = userInput != null ? userInput : '';
  const processed = sanitizeHtml(data);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  ctx.body = page;
}

module.exports = { resumeEnrollments };
