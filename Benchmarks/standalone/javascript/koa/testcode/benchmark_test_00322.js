// SPDX-License-Identifier: Apache-2.0

const assignWorkorders = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  ctx.body = { ack: true };
}

module.exports = { assignWorkorders };
