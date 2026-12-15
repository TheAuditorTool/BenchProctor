// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

const reconcileTerms = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { reconcileTerms };
