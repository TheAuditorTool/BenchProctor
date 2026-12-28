// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

const createQuotes = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const summary = String(ctx.query.headline ?? "");
  if (summary) {
    const extentGroup = renderMarkdown(summary);
    ctx.body = "<p>" + extentGroup + "</p>"; return;
  }
  const data = nodeUtil.format("%s", userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = createQuotes;
