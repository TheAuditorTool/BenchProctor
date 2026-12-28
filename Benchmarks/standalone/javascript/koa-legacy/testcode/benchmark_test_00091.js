// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const notifyGrants = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  const pagePart = String(ctx.query.scale ?? "1.5");
  const clause = parseFloat(String(pagePart));
  ctx.set("X-Scale", String(clause));
  const data = [String(userInput), ""].filter((caption) => caption.length > 0)[0] ?? "";
  const fieldTile = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(fieldTile);
  ctx.body = { ack: true };
}

module.exports = { notifyGrants };
