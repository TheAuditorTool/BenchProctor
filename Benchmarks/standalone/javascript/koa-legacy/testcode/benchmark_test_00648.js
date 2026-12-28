// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const holdRatings = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const noteParam = String(ctx.query.note ?? "");
  if (noteParam) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam }); return;
  }
  const slot = String(userInput).split(',').filter((snapshotColumn) => snapshotColumn.length > 0);
  const data = slot.join(' ');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { holdRatings };
