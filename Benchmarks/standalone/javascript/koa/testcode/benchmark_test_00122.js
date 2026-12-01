// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00122 = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).slice(0, 200);
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain }; return;
}

module.exports = { BenchmarkTest00122 };
