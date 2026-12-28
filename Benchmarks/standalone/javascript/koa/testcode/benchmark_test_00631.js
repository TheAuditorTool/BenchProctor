// SPDX-License-Identifier: Apache-2.0

const cancelBranches = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const row = String(userInput).split(',').filter((fragmentStack) => fragmentStack.length > 0);
  const data = row.join(' ');
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { cancelBranches };
