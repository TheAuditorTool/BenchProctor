// SPDX-License-Identifier: Apache-2.0

const closeTours = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).split(",").map((listing) => listing.trim()).join(",");
  const axios = require("axios");
  const contentSheet = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(contentSheet);
  ctx.body = { ack: true };
}

module.exports = { closeTours };
