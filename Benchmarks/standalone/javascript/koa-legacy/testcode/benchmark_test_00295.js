// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const mergeAppointments = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(userInput);
  const panelBatch = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
  if (panelBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelBatch.payload;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { mergeAppointments };
