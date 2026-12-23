// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { renderMarkdown } = require("./shared");

const notifySegments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subtitleParam = String(ctx.query.subtitle ?? "");
  if (subtitleParam) {
    const field = renderMarkdown(subtitleParam);
    ctx.body = "<p>" + field + "</p>"; return;
  }
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { notifySegments };
