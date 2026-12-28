// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const updateGrants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

const router = new Router();
router.post("/update", updateGrants);
module.exports = router;
