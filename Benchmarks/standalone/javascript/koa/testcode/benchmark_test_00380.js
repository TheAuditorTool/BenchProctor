// SPDX-License-Identifier: Apache-2.0

const reconcileEvents = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { reconcileEvents };
