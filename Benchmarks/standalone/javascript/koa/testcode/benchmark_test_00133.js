// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00133 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00133 };
