// SPDX-License-Identifier: Apache-2.0

const lockTrainings = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  ctx.app.context.announcement = String(processed);
  ctx.body = { ack: true };
}

module.exports = lockTrainings;
