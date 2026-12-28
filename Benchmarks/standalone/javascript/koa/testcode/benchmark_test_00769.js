// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const cancelAppointments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = [];
  for (const blockStrip of String(userInput).split(',')) { if (blockStrip !== '') { panel.push(blockStrip); } }
  const data = panel.join(',');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { cancelAppointments };
