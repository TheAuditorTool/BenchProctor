// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const joi = require("joi");

const restoreKits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(marked.parse(String(caption)))); return; }
  const data = userInput != null ? userInput : '';
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { restoreKits };
