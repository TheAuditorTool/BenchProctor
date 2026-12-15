// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const zod = require("zod");

const suspendBadges = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(caption)); return; }
  const [data] = String(userInput).split(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { suspendBadges };
