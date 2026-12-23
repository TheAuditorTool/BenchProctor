// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const priceShifts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceFailure) { data = userInput; }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const element = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", element, null).update(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/shifts/price", priceShifts);
module.exports = router;
