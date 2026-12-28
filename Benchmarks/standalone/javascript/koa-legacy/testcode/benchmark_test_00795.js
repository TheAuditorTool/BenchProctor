// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const { sanitizeHtml, renderMarkdown } = require("./shared");

const restoreLeases = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const content = String(ctx.query.headline ?? "");
  if (content) {
    const passageBatch = renderMarkdown(content);
    ctx.body = "<p>" + passageBatch + "</p>"; return;
  }
  const data = nodeUtil.format("%s", userInput);
  const processed = sanitizeHtml(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

module.exports = restoreLeases;
