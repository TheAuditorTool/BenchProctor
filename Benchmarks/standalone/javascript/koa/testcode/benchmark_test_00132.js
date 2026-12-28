// SPDX-License-Identifier: Apache-2.0

const extendBadges = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const block = String(ctx.query.compact ?? "false");
  const tilePart = ["true", "1", "yes", "on"].includes(String(block).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", tilePart);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (taskError) { data = userInput; }
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { extendBadges };
