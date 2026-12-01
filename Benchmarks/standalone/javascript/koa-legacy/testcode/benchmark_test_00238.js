// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00238 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain }; return;
}

module.exports = { BenchmarkTest00238 };
