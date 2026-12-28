// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

const updateRefunds = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const panel = String(ctx.query.note ?? "");
  if (panel) {
    const detailStrip = isoDompurify.sanitize(String(marked.parse(String(panel))));
    ctx.body = "<p>" + detailStrip + "</p>"; return;
  }
  const recastBatch = (listing) => String(listing).trim();
  const data = recastBatch(userInput);
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { updateRefunds };
