// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const estimateTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((summary) => summary.length > 0)[0] ?? "";
  let paragraphStack;
  try { paragraphStack = JSON.parse(String(data)); } catch (queryFailure) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (paragraphStack && paragraphStack.address && typeof paragraphStack.address.city === "string") {
    const notice = paragraphStack.address.city.toUpperCase();
    ctx.body = { city: notice }; return;
  } else { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimate", estimateTransfers);
module.exports = router;
