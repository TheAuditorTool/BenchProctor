// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00146 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  JSON.parse(data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00146 };
