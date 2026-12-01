// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00186 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  ctx.res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00186 };
