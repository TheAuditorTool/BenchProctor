// SPDX-License-Identifier: Apache-2.0

const confirmInspections = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const sample = String(userInput);
  const phraseBlock = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (phraseBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phraseBlock.payload;
  const listing = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const tile = { method: "get", url: String(listing), timeout: 5000, maxRedirects: 0 };
  await axios.request(tile);
  ctx.body = { ack: true };
}

module.exports = { confirmInspections };
