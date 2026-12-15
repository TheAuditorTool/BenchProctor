// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const pinLeases = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(processed), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { pinLeases };
