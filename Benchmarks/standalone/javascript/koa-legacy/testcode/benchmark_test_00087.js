// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

const ratePlans = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(marked.parse(String(caption)))); return; }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { ratePlans };
