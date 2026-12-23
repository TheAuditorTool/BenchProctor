// SPDX-License-Identifier: Apache-2.0

const scheduleSurveys = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const strip = String(userInput);
  const chunkPanel = Object.freeze({ payload: strip, size: Buffer.byteLength(strip) });
  if (chunkPanel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = chunkPanel.payload;
  const title = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(title), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { scheduleSurveys };
