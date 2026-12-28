// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const pauseSegments = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = decodeURIComponent(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { pauseSegments };
