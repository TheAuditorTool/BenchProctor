// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const prioritizeCoupons = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = prioritizeCoupons;
