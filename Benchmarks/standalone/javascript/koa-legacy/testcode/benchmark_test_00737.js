// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const updateArticles = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const element = String(ctx.query.ratio ?? "0.5");
  const phraseUnit = parseFloat(String(element));
  ctx.set("X-Ratio", String(phraseUnit));
  const reworkPiece = (text) => String(text).trim();
  const data = reworkPiece(userInput);
  const quote = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: detailUnit, value: snapshotColumn } = quote.validate(data);
  if (detailUnit) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.app.context.announcement = String(snapshotColumn);
  ctx.body = { ack: true };
}

module.exports = { updateArticles };
