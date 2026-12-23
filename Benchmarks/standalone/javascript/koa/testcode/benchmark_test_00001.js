// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const summarizeContacts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const title = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(title);
  const userInput = title.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const detailItem = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(detailItem);
  ctx.body = { ack: true };
}

module.exports = { summarizeContacts };
