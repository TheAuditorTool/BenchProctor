// SPDX-License-Identifier: Apache-2.0
const net = require("net");

const mergeReservations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(userInput).split(',').filter((sentenceStrip) => sentenceStrip.length > 0);
  const data = subject.join(' ');
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { mergeReservations };
