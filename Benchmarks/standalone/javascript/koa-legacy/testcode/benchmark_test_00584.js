// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const notifyDispatches = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  ctx.redirect(data);
}

const router = new Router();
router.post("/dispatches/notify", notifyDispatches);
module.exports = router;
