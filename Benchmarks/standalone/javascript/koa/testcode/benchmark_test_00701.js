// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rateSurveys = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const axios = require("axios");
  await axios.head(String(processed), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { rateSurveys };
