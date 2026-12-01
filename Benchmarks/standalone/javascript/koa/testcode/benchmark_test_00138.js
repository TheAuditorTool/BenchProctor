// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00138 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = String(userInput).slice(0, 200);
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00138 };
