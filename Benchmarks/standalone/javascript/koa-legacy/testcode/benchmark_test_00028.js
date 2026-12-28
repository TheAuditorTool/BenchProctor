// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const submitCategories = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const field = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (field) {
    const detailLeaf = field[1];
    ctx.body = { domain: detailLeaf }; return;
  } else { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
}

const router = new Router();
router.post("/submit", submitCategories);
module.exports = router;
