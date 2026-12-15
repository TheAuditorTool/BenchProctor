// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const scheduleRegistrations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = Array.from(entropyBytes, (b) => alphabet[b % alphabet.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = scheduleRegistrations;
