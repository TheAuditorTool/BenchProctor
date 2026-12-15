// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reassignPickups = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  ctx.session.data = String(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignPickups);
module.exports = router;
