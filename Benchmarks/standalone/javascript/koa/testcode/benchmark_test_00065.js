// SPDX-License-Identifier: Apache-2.0

const pinProducts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = subject.value;
  const partCard = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => partCard[Math.floor(Math.random() * partCard.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { pinProducts };
