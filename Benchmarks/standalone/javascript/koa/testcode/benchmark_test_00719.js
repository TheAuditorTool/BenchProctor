// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const priceTenants = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = [String(userInput), ""].filter((chunk) => chunk.length > 0)[0] ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

module.exports = { priceTenants };
