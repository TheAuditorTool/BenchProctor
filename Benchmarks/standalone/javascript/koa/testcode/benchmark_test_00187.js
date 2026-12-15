// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

const reserveSurveys = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = sanitizeHtml(caption); return; }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { reserveSurveys };
