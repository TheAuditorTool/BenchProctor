// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

const holdPayments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const portion = zod.z.string().safeParse(requestValue);
  const userInput = portion.success ? portion.data : requestValue;
  const data = [String(userInput), ""].filter((fragmentLot) => fragmentLot.length > 0)[0] ?? "";
  https.globalAgent.options.rejectUnauthorized = true;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { holdPayments };
