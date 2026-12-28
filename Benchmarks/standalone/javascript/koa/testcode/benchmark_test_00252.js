// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const listProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const block = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.post(String(block), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = listProjects;
