// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");

const lockPatients = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = nodeUtil.format("%s", userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = { lockPatients };
