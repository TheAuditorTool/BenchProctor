// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const BenchmarkTest00276 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { BenchmarkTest00276 };
