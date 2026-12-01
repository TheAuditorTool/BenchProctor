// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00048 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00048 };
