// SPDX-License-Identifier: Apache-2.0

const confirmLeases = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { confirmLeases };
