// SPDX-License-Identifier: Apache-2.0

const rankBalances = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const detail = parseFloat(String(userInput));
  Object.assign(ctx.session, { data: String(detail), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = rankBalances;
