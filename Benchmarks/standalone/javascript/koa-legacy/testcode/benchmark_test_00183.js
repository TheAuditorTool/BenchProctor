// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

const submitLoans = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = sanitizeHtml(caption); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { submitLoans };
