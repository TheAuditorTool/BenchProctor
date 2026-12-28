// SPDX-License-Identifier: Apache-2.0

const duplicateRewards = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(userInput);
  ctx.body = { ack: true };
}

module.exports = { duplicateRewards };
