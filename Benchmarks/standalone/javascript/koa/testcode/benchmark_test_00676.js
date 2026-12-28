// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

const assignParcels = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = sanitizeHtml(data);
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { assignParcels };
