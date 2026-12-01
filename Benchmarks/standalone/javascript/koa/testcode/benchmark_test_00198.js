// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00198 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.redirect(data);
}

module.exports = { BenchmarkTest00198 };
