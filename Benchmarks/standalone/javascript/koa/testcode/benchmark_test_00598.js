// SPDX-License-Identifier: Apache-2.0

const planCredits = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = `${userInput}`;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { planCredits };
