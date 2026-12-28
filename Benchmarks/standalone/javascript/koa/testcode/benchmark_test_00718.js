// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const tallyForecasts = async (ctx) => {
  const userInput = ctx.params.id || "";
  const outline = [];
  const recastLine = (stripUnit) => { outline.push(stripUnit); };
  String(userInput).split("\n").forEach(recastLine);
  const data = outline.join("\n");
  ctx.body = escapeHtml(data);
}

const router = new Router();
router.post("/forecasts/tally/:id", tallyForecasts);
module.exports = router;
