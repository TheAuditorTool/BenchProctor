// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const updatePrograms = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

module.exports = { updatePrograms };
