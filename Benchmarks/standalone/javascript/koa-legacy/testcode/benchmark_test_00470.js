// SPDX-License-Identifier: Apache-2.0

const pinArticles = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const combineTile = (memo) => String(memo).trim();
  const data = combineTile(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { pinArticles };
