// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const confirmLeases = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(ctx.query.device ?? "unknown");
  const noticePart = String(record).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + noticePart);
  const data = String(userInput).split(",").map((panel) => panel.trim()).join(",");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = confirmLeases;
