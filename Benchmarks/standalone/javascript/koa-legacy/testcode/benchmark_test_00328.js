// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

const approveWishlists = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = userInput != null ? userInput : '';
  const processed = renderMarkdown(data);
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { approveWishlists };
