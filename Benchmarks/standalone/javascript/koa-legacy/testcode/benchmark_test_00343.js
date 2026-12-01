// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00343 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = decodeURIComponent(userInput);
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { BenchmarkTest00343 };
