// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

const summarizeDonations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(ctx.query.format ?? "short");
  const cardPiece = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: block, value: posting } = cardPiece.validate(sample);
  if (block) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", posting);
  const segment = String(userInput);
  const passageStrip = Object.freeze({ payload: segment, size: Buffer.byteLength(segment) });
  if (passageStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = passageStrip.payload;
  const subjectRow = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.session.data = String(subjectRow);
  ctx.body = { ack: true };
}

module.exports = { summarizeDonations };
