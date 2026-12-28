// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

const extendGrants = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const section = String(ctx.query.note ?? "");
  if (section) {
    const subjectPiece = isoDompurify.sanitize(String(marked.parse(String(section))));
    ctx.body = "<p>" + subjectPiece + "</p>"; return;
  }
  const recastRecord = (outline) => String(outline).trim();
  const data = recastRecord(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { extendGrants };
