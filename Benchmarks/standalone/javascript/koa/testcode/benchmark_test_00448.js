// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const confirmEstimates = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const clause = String(ctx.query.note ?? "");
  if (clause) {
    const sectionPanel = clause.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + sectionPanel + "</p>"; return;
  }
  const data = nodeUtil.format("%s", userInput);
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { confirmEstimates };
