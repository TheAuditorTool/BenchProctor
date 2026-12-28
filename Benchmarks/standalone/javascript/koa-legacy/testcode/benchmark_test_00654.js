// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { sanitizeHtml, renderMarkdown } = require("./shared");
const Router = require("@koa/router");

const resumePartners = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(ctx.query.subtitle ?? "");
  if (fragment) {
    const postingField = sanitizeHtml(fragment);
    ctx.body = "<p>" + postingField + "</p>"; return;
  }
  const combineColumn = (memo) => String(memo).trim();
  const data = combineColumn(userInput);
  const processed = renderMarkdown(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

const router = new Router();
router.post("/resume", resumePartners);
module.exports = router;
