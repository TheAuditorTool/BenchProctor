// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const reviewRegistrations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

const router = new Router();
router.post("/review", reviewRegistrations);
module.exports = router;
