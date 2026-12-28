// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const planForecasts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const fragment = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(fragment)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", fragment);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  ctx.body = page;
}

const router = new Router();
router.post("/forecasts/plan", planForecasts);
module.exports = router;
