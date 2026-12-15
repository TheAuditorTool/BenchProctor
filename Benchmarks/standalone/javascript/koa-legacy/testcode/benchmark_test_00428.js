// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

const suspendLots = async (ctx) => {
  const userInput = ctx.params.id || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(marked.parse(String(caption)))); return; }
  const [data] = String(userInput).split(',');
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { suspendLots };
