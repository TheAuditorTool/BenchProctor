// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const settlePlans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const card = userInput;
  const data = (card && card.length > 0) ? card : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { settlePlans };
