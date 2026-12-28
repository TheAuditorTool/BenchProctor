// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { sanitizeHtml } = require("./shared");
const Router = require("@koa/router");

const updateKits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(userInput).split(',').filter((summaryField) => summaryField.length > 0);
  const data = content.join(' ');
  const processed = sanitizeHtml(data);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  ctx.body = page;
}

const router = new Router();
router.post("/kits/update", updateKits);
module.exports = router;
