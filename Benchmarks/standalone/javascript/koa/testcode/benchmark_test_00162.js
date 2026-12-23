// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

const archiveBalances = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const processed = renderMarkdown(data);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { archiveBalances };
