// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const holdInspections = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = note.value;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/hold", holdInspections);
module.exports = router;
