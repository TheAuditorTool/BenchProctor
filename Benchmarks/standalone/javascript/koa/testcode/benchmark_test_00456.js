// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

const reassignMilestones = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const note = String(ctx.query.subtitle ?? "");
  if (note) {
    const noteRow = isoDompurify.sanitize(String(note));
    ctx.body = "<p>" + noteRow + "</p>"; return;
  }
  const data = userInput != null ? userInput : '';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = { reassignMilestones };
