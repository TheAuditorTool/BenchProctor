// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const tallyGuests = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const extent = String(ctx.query.note ?? "");
  if (extent) {
    const columnItem = extent.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + columnItem + "</p>"; return;
  }
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { tallyGuests };
