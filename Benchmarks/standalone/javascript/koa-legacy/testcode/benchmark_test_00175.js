// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00175 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  ctx.app.context.announcement = String(parsedNum);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00175 };
