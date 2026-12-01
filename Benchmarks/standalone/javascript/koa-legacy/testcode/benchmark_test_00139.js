// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00139 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const requested = parseInt(userInput, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { BenchmarkTest00139 };
