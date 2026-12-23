// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const Router = require("@koa/router");

const updateFulfillments = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = userInput != null ? userInput : '';
  const processed = isoDompurify.sanitize(String(data));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

const router = new Router();
router.post("/fulfillments/update/:id", updateFulfillments);
module.exports = router;
