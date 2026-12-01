// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00341 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00341 };
