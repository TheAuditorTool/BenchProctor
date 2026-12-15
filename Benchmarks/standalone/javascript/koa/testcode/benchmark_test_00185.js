// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const assignFacilities = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

module.exports = { assignFacilities };
