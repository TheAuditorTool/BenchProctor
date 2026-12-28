// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const batchContacts = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const noteParam = String(ctx.query.note ?? "");
  if (noteParam) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam }); return;
  }
  const summary = String(userInput).split(',').filter((cellStack) => cellStack.length > 0);
  const data = summary.join(' ');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { batchContacts };
