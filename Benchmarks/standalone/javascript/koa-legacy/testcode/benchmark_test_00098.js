// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00098 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.cookies.set("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00098 };
