// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00085 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00085 };
