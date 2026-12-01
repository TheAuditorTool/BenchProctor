// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00256 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00256 };
