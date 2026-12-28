// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const lockClaims = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

const router = new Router();
router.post("/lock", lockClaims);
module.exports = router;
