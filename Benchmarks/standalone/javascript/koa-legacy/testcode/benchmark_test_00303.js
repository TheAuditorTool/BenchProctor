// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00303 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain }; return;
}

module.exports = { BenchmarkTest00303 };
