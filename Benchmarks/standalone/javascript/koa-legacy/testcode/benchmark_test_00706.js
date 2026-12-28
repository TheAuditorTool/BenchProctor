// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const tallyForecasts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const slot = String(ctx.query.ratio ?? "0.5");
  const sectionEntry = parseFloat(String(slot));
  ctx.set("X-Ratio", String(sectionEntry));
  const caption = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = caption;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/forecasts/tally", tallyForecasts);
module.exports = router;
