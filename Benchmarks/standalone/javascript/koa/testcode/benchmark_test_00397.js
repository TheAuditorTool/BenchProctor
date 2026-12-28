// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

const settleDrivers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = `${userInput}`;
  const processed = renderMarkdown(data);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { settleDrivers };
