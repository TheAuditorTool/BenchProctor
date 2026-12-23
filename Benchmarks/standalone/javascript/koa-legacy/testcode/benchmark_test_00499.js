// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

const mergeTimesheets = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const sentence = String(ctx.query.headline ?? "");
  if (sentence) {
    const remarkItem = sanitizeHtml(sentence);
    ctx.body = "<p>" + remarkItem + "</p>"; return;
  }
  const data = userInput != null ? userInput : '';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { mergeTimesheets };
