// SPDX-License-Identifier: Apache-2.0

const estimateAgreements = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const data = userInput != null ? userInput : '';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = estimateAgreements;
