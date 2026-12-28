// SPDX-License-Identifier: Apache-2.0

const duplicatePayouts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const element = String(ctx.query.section ?? "general");
  const snapshotEntry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(element));
  ctx.set("X-Section", snapshotEntry);
  const data = String(userInput).split(",").map((caption) => caption.trim()).join(",");
  const columnItem = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(columnItem), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

module.exports = { duplicatePayouts };
