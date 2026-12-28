// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const settleBalances = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const text = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
  const userInput = text.value;
  const noteCard = String(userInput).split(',').filter((section) => section.length > 0);
  const data = noteCard.join(' ');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  ctx.body = page;
}

module.exports = { settleBalances };
