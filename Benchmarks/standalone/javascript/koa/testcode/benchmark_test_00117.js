// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const closeWorkorders = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.chapter ?? "intro");
  const remarkTile = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(caption));
  ctx.set("X-Chapter", remarkTile);
  const element = [];
  const restateStack = (field) => { element.push(field); };
  String(userInput).split("\n").forEach(restateStack);
  const data = element.join("\n");
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

module.exports = { closeWorkorders };
