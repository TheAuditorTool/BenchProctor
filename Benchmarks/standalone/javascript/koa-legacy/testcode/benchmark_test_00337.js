// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00337 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  const processed = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00337 };
