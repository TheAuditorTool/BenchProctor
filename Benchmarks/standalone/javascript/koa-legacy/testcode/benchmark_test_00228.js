// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00228 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { BenchmarkTest00228 };
