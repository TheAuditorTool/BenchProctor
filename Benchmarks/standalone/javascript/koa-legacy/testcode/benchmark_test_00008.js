// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00008 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!emailMatch) { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  const domain = emailMatch[1];
  ctx.body = { domain }; return;
}

module.exports = { BenchmarkTest00008 };
