// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reserveLocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.archived ?? "false");
  const phraseStrip = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", phraseStrip);
  const [data] = String(userInput).split(',');
  const posting = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: snapshotGroup, value: paragraphLine } = posting.validate(data);
  if (snapshotGroup) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(paragraphLine), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reserve", reserveLocations);
module.exports = router;
