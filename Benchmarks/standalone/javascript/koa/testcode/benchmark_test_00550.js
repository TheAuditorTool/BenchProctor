// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const suspendShipments = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: userInput });
  ctx.body = page;
}

const router = new Router();
router.post("/suspend", suspendShipments);
module.exports = router;
