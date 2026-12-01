// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00149 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00149 };
