// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const priceQuotes = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const excerptTile = [];
  for (const sheet of String(userInput).split(',')) { if (sheet !== '') { excerptTile.push(sheet); } }
  const data = excerptTile.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = priceQuotes;
