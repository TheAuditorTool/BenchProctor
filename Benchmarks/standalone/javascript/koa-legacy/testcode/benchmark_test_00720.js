// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const tallyCollections = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const content = userInput;
  const data = (content && content.length > 0) ? content : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { tallyCollections };
