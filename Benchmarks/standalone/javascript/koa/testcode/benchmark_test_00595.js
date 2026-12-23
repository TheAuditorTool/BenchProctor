// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const planBookings = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const clause = String(ctx.query.note ?? "");
  if (clause) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: clause }); return;
  }
  const data = userInput != null ? userInput : '';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

const router = new Router();
router.post("/plan", planBookings);
module.exports = router;
