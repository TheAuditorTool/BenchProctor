// SPDX-License-Identifier: Apache-2.0

const approveBalances = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  Object.assign(ctx.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { approveBalances };
