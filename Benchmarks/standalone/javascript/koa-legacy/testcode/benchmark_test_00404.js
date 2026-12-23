// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const updatePurchases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((card) => card.length > 0)[0] ?? "";
  const recordCount = parseInt(String(data), 10);
  const sheetPiece = (recordCount * 64) >>> 0;
  if (sheetPiece !== recordCount * 64) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const table = new ArrayBuffer(sheetPiece);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { updatePurchases };
