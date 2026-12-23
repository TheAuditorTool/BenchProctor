// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const duplicateLoans = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = userInput != null ? userInput : '';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/duplicate/:id", duplicateLoans);
module.exports = router;
