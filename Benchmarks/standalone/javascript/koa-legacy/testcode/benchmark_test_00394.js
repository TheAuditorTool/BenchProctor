// SPDX-License-Identifier: Apache-2.0

const duplicateTours = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = duplicateTours;
