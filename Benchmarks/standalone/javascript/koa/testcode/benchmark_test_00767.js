// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const notifyParcels = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const section = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(section);
  const userInput = section.value;
  const chunkUnit = String(userInput).split(',').filter((snapshot) => snapshot.length > 0);
  const data = chunkUnit.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

const router = new Router();
router.post("/notify", notifyParcels);
module.exports = router;
