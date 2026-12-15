// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const scheduleSeasons = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

module.exports = { scheduleSeasons };
