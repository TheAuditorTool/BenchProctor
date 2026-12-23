// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");

const reviewUnits = async (ctx) => {
  const userInput = ctx.params.id || "";
  const collectTile = (section) => String(section).trim();
  const data = collectTile(userInput);
  const processed = isoDompurify.sanitize(String(data));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  ctx.body = page;
}

module.exports = { reviewUnits };
