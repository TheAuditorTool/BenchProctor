// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

const pauseCustomers = async (ctx) => {
  const userInput = ctx.params.id || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(caption)); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { pauseCustomers };
