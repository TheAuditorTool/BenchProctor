// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const closeCredits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const passageItem = [];
  for (const sheet of String(userInput).split(',')) { if (sheet !== '') { passageItem.push(sheet); } }
  const data = passageItem.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = { closeCredits };
