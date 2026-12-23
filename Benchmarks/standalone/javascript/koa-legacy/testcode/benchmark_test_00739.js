// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

const rescheduleVehicles = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const section = String(ctx.query.headline ?? "");
  if (section) {
    const chunkPiece = sanitizeHtml(section);
    ctx.body = "<p>" + chunkPiece + "</p>"; return;
  }
  const data = userInput != null ? userInput : '';
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { rescheduleVehicles };
