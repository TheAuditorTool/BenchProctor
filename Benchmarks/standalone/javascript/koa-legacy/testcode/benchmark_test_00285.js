// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00285 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = `${userInput}`;
  ctx.redirect(data);
}

module.exports = { BenchmarkTest00285 };
