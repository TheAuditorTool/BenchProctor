// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

const reviewSubscriptions = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (storeError) { data = String(userInput); }
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  ctx.body = { ack: true };
}

module.exports = { reviewSubscriptions };
