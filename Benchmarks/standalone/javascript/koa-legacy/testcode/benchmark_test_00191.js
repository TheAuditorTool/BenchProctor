// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00191 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00191 };
