// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00015 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  ctx.redirect(data);
}

module.exports = { BenchmarkTest00015 };
