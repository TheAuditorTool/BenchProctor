// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const confirmDeposits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memoEntry = String(userInput);
  const cardRow = [];
  let sentenceRecord = 0;
  while (sentenceRecord < memoEntry.length) { cardRow.push(memoEntry.slice(sentenceRecord, sentenceRecord + 4096)); sentenceRecord += 4096; }
  const data = cardRow.join('');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { confirmDeposits };
