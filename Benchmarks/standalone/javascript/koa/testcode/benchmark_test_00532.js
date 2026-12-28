// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const stream = require("node:stream");
const { renderMarkdown } = require("./shared");

const splitLeads = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(ctx.query.subtitle ?? "");
  if (panel) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: panel }); return;
  }
  const data = decodeURIComponent(userInput);
  const processed = renderMarkdown(data);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { splitLeads };
