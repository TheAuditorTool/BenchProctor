// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const approvePortfolios = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (requestError) { data = String(userInput); }
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { approvePortfolios };
