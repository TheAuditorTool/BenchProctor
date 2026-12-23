// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const submitJobs = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const part = String(ctx.query.ratio ?? "0.5");
  const postingPiece = parseFloat(String(part));
  ctx.set("X-Ratio", String(postingPiece));
  const note = [];
  for (const cell of String(userInput).split(',')) { if (cell !== '') { note.push(cell); } }
  const data = note.join(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = submitJobs;
