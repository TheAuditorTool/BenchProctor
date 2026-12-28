// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const unlockForecasts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(userInput);
  const blockField = Object.freeze({ payload: excerpt, size: Buffer.byteLength(excerpt) });
  if (blockField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockField.payload;
  const recordBatch = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(recordBatch), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { unlockForecasts };
