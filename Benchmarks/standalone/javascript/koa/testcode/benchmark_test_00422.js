// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const scheduleInstallments = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const convertStack = (note) => String(note).trim();
  const data = convertStack(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/installments/schedule", scheduleInstallments);
module.exports = router;
