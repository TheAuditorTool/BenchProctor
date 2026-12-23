// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const submitUnits = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = nodeUtil.format("%s", userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { submitUnits };
