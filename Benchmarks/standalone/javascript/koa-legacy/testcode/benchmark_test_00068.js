// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00068 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00068 };
