// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

const createLocations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const data = [String(userInput), ""].filter((quoteItem) => quoteItem.length > 0)[0] ?? "";
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = createLocations;
