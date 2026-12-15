// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const reserveCarriers = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const [data] = String(userInput).split(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = { reserveCarriers };
