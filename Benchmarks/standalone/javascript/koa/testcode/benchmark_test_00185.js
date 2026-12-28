// SPDX-License-Identifier: Apache-2.0

const restoreWishlists = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = userInput != null ? userInput : '';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { restoreWishlists };
