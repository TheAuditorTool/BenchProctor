// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const approveVehicles = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const paragraph = String(ctx.query.note ?? "");
  if (paragraph) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: paragraph }); return;
  }
  const data = userInput != null ? userInput : '';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/vehicles/approve", approveVehicles);
module.exports = router;
