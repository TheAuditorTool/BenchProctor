// SPDX-License-Identifier: Apache-2.0

const notifyArticles = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  Object.assign(ctx.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { notifyArticles };
