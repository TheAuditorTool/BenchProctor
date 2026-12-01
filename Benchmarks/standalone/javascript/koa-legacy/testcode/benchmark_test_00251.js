// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00251 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00251 };
