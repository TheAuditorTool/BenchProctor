// SPDX-License-Identifier: Apache-2.0

const updateBids = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = userInput;
  const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
  ctx.res.setHeader("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sessionParam = String(ctx.query.session ?? "");
  if (sessionParam) {
    ctx.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  ctx.body = { ack: true };
}

module.exports = { updateBids };
