// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00179 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  const data = userInput != null ? userInput : '';
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { BenchmarkTest00179 };
