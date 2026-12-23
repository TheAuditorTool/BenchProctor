// SPDX-License-Identifier: Apache-2.0

const rankPromotions = async (ctx) => {
  const userInput = ctx.request.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const requested = parseInt(data, 10);
  const record = (requested + 1) | 0;
  const buf = Buffer.alloc(record);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { rankPromotions };
