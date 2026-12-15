// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const archiveListings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const label = String(data).slice(0, 8);
  const tokenArray = crypto.getRandomValues(new Uint8Array(16));
  const tokenBytes = Buffer.from(tokenArray);
  ctx.body = { token: Buffer.from(tokenBytes).toString("hex"), label }; return;
}

module.exports = { archiveListings };
