// SPDX-License-Identifier: Apache-2.0

const priceTickets = async (ctx) => {
  const userInput = ctx.request.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const requested = parseInt(data, 10);
  const record = requested + 1;
  if (!(record >= -2147483648 && record <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(record);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { priceTickets };
