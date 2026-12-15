// SPDX-License-Identifier: Apache-2.0

const duplicateClinics = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = duplicateClinics;
