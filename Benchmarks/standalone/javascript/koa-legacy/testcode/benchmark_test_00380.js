// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

const rateDiscounts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { rateDiscounts };
