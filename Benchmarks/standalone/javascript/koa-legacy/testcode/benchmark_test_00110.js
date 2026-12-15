// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const finalizeTasks = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordCount = parseInt(String(userInput), 10);
  const slotCount = Math.imul(recordCount, 16) >>> 0;
  if (slotCount !== recordCount * 16) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(slotCount);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { finalizeTasks };
