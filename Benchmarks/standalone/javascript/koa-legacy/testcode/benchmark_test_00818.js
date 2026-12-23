// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const estimateRatings = async (ctx) => {
  const userInput = ctx.params.id || "";
  const collectLeaf = (cell) => String(cell).trim();
  const data = collectLeaf(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  ctx.body = page;
}

module.exports = { estimateRatings };
