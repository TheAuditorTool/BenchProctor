// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const detailVouchers = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { detailVouchers };
