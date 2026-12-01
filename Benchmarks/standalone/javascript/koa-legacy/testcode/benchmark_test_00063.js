// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00063 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  ctx.redirect(data);
}

module.exports = { BenchmarkTest00063 };
