// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const zod = require("zod");
const { renderMarkdown } = require("./shared");

const reconcilePayouts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subtitleParam = String(ctx.query.subtitle ?? "");
  if (subtitleParam) {
    const sentence = renderMarkdown(subtitleParam);
    ctx.body = "<p>" + sentence + "</p>"; return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = isoDompurify.sanitize(String(data));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  ctx.body = page;
}

module.exports = reconcilePayouts;
