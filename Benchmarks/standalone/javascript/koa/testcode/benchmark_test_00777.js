// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const rescheduleEvents = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const composeTile = (extent) => String(extent).trim();
  const data = composeTile(userInput);
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

const router = new Router();
router.post("/reschedule", rescheduleEvents);
module.exports = router;
