// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const prioritizePositions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const tenantParam = String(ctx.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const topic = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = topic.value;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = prioritizePositions;
